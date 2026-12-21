import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Navigation,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import { TrajectoryStop } from '../data/suShiChronicle';
import {
  THREE_PERIOD_LEGEND,
  ThreePeriodCategory,
  RELIEF_MAP_CITIES,
  NORTHERN_SONG_POSTAL_NETWORK,
  HISTORICAL_POST_WAYPOINTS,
  CURVED_TRAJECTORY_ARCS,
  MapHubCity,
  CityAssociatedRoute,
  getActiveTargetCityId,
  getActiveWaypointNameOnLeg,
  getCityAssociatedRoutes,
  getNextStopIndexForCityClick,
} from '../data/reliefMapLayout';
import {
  getPartialSvgPath,
  getTravelerStateOnReliefMap,
  clampMapPanForZoom,
  getVisibleSvgViewport,
} from '../utils/trajectoryMath';

export interface MapLayerState {
  showModernNames: boolean;
  showFullTrajectory: boolean;
  cameraFollow: boolean;
}

interface NorthernSongMapProps {
  stops: TrajectoryStop[];
  activeStopIndex: number;
  legProgress: number;
  isPlaying: boolean;
  layers: MapLayerState;
  focusedCityId: string | null;
  inspectedCity: MapHubCity;
  inspectedCityRoutes: CityAssociatedRoute[];
  activeCityRouteIndex: number;
  isInspectorOpen: boolean;
  onSelectStop: (index: number) => void;
  onFocusCity: (cityId: string | null) => void;
  onCycleCityRoute: () => void;
  onToggleLayer: (key: keyof MapLayerState) => void;
  onToggleInspector: () => void;
}

const RELIEF_BASEMAP_URL =
  '/src/assets/images/song_relief_basemap_portrait_1795009481013.jpg';

// Inner calibrated relief basemap coordinates remain strictly 0..900 x 0..1200.
// Extended cartographic folio viewBox (-115..1015 x -10..1210) creates a seamless,
// well-proportioned archival scroll plate (1130 x 1220) with zero harsh seams or dead letterbox margins.
const MAP_CORE_W = 900;
const MAP_CORE_H = 1200;
const VB_X = -115;
const VB_Y = -10;
const VB_W = 1130;
const VB_H = 1220;

export const NorthernSongMap: React.FC<NorthernSongMapProps> = ({
  stops,
  activeStopIndex,
  legProgress,
  isPlaying,
  layers,
  focusedCityId,
  inspectedCity,
  inspectedCityRoutes,
  activeCityRouteIndex,
  isInspectorOpen,
  onSelectStop,
  onFocusCity,
  onCycleCityRoute,
  onToggleLayer,
  onToggleInspector,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
    unitsPerPx: number;
  } | null>(null);

  const [selectedPeriod, setSelectedPeriod] = useState<
    ThreePeriodCategory | 'all'
  >('all');
  const [showArcLabels, setShowArcLabels] = useState<boolean>(true);
  const [showPostWaypoints, setShowPostWaypoints] = useState<boolean>(true);
  const [hoveredCityId, setHoveredCityId] = useState<string | null>(null);

  const activeStop = stops[activeStopIndex] || stops[0];

  const getClampedPan = (
    rawPan: { x: number; y: number },
    targetZoom: number
  ) => {
    const rect = svgRef.current?.getBoundingClientRect();
    const containerWidth = rect?.width || 800;
    const containerHeight = rect?.height || 720;
    return clampMapPanForZoom(rawPan, {
      zoom: targetZoom,
      containerWidth,
      containerHeight,
      viewBoxWidth: VB_W,
      viewBoxHeight: VB_H,
      contentWidth: 1020,
      contentHeight: MAP_CORE_H,
    });
  };

  const stepZoom = (delta: number) => {
    setZoom((prevZoom) =>
      Math.max(1, Math.min(2.8, Number((prevZoom + delta).toFixed(2))))
    );
  };

  // Compute traveler position along the exact historical post-road & waterway spline in 900x1200 relief coordinate space
  const travelerState = useMemo(
    () => getTravelerStateOnReliefMap(activeStopIndex, legProgress),
    [activeStopIndex, legProgress]
  );
  const travelerXY: [number, number] = [travelerState.x, travelerState.y];

  const transitWaypointName = useMemo(
    () => getActiveWaypointNameOnLeg(activeStopIndex, legProgress),
    [activeStopIndex, legProgress]
  );

  // Smooth mouse-wheel zoom directly on the map canvas (non-passive so page does not scroll)
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      setZoom((prevZoom) =>
        Math.max(1, Math.min(2.8, Number((prevZoom + delta).toFixed(2))))
      );
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Re-clamp pan cleanly when viewport or side panel width changes
  useEffect(() => {
    setPan((prev) => {
      const clamped = getClampedPan(prev, zoom);
      return prev.x === clamped.x && prev.y === clamped.y
        ? prev
        : { x: clamped.x, y: clamped.y };
    });
  }, [isInspectorOpen, zoom]);

  // Smooth camera follow when enabled (strictly clamped within zoomed map bounds)
  useEffect(() => {
    if (!layers.cameraFollow) return;
    const effectiveZoom = zoom < 1.45 ? 1.45 : zoom;
    if (zoom < 1.45) {
      setZoom(1.45);
    }
    const centerX = MAP_CORE_W / 2;
    const centerY = MAP_CORE_H / 2;
    const rawTarget = {
      x: (centerX - travelerState.x) * effectiveZoom,
      y: (centerY - travelerState.y) * effectiveZoom,
    };
    const clamped = getClampedPan(rawTarget, effectiveZoom);

    setPan((prev) =>
      Math.abs(prev.x - clamped.x) < 0.05 && Math.abs(prev.y - clamped.y) < 0.05
        ? prev
        : { x: clamped.x, y: clamped.y }
    );
  }, [
    layers.cameraFollow,
    travelerState.x,
    travelerState.y,
    activeStopIndex,
    zoom,
  ]);

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if (e.button !== 0 || zoom <= 1) return;
    const rect = svgRef.current?.getBoundingClientRect();
    const { unitsPerPx } = getVisibleSvgViewport(
      rect?.width || 800,
      rect?.height || 720,
      VB_W,
      VB_H
    );
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      unitsPerPx,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragStartRef.current) return;
    const dxSvg =
      (e.clientX - dragStartRef.current.x) * dragStartRef.current.unitsPerPx;
    const dySvg =
      (e.clientY - dragStartRef.current.y) * dragStartRef.current.unitsPerPx;
    const clamped = getClampedPan(
      {
        x: dragStartRef.current.panX + dxSvg,
        y: dragStartRef.current.panY + dySvg,
      },
      zoom
    );
    setPan({ x: clamped.x, y: clamped.y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleDoubleClick = () => {
    setZoom((prevZoom) => (prevZoom < 1.6 ? 1.75 : 1));
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-[#EDF1EC] border border-[#D4C9B4] rounded-lg overflow-hidden select-none shadow-[0_2px_16px_rgba(28,25,23,0.05)]">
      {/* Compact Single-Row Map Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-[#FBF9F5] border-b border-[#DDD3C0] z-10 shrink-0">
        {/* Left: 3-Period Trajectory Filter */}
        <div
          role="group"
          aria-label="按三期轨迹筛选"
          className="flex items-center gap-0.5 bg-[#EFE8D8] p-0.5 rounded-md"
        >
          <button
            type="button"
            onClick={() => setSelectedPeriod('all')}
            className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              selectedPeriod === 'all'
                ? 'bg-[#1C1917] text-[#F7F3EA]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            全部轨迹
          </button>
          <button
            type="button"
            onClick={() =>
              setSelectedPeriod(
                selectedPeriod === 'pre-utai' ? 'all' : 'pre-utai'
              )
            }
            className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              selectedPeriod === 'pre-utai'
                ? 'bg-[#48882B] text-white'
                : 'text-[#366820] hover:bg-[#E4DAC6]'
            }`}
          >
            乌台案前
          </button>
          <button
            type="button"
            onClick={() =>
              setSelectedPeriod(
                selectedPeriod === 'huangzhou-yuanyou'
                  ? 'all'
                  : 'huangzhou-yuanyou'
              )
            }
            className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              selectedPeriod === 'huangzhou-yuanyou'
                ? 'bg-[#1A4B6E] text-white'
                : 'text-[#1A4B6E] hover:bg-[#E4DAC6]'
            }`}
          >
            黄州至元祐
          </button>
          <button
            type="button"
            onClick={() =>
              setSelectedPeriod(
                selectedPeriod === 'south-exile' ? 'all' : 'south-exile'
              )
            }
            className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              selectedPeriod === 'south-exile'
                ? 'bg-[#A62B2B] text-white'
                : 'text-[#A62B2B] hover:bg-[#E4DAC6]'
            }`}
          >
            南下与北归
          </button>
        </div>

        {/* Right: Minimal Cartographic Display Toggles & Side Rail Toggle */}
        <div className="flex items-center gap-1.5">
          {!isInspectorOpen && inspectedCityRoutes.length > 1 && (
            <button
              type="button"
              onClick={onCycleCityRoute}
              className="px-2 py-1 text-xs font-medium bg-[#F3ECE0] hover:bg-[#E5DAC6] text-[#9A3412] border border-[#D6CBB8] rounded transition-colors whitespace-nowrap shrink-0"
              title="点击切换该城市的下一段关联路线"
            >
              {inspectedCity.name} {activeCityRouteIndex + 1}/
              {inspectedCityRoutes.length} ↻
            </button>
          )}

          <div className="flex items-center gap-0.5 bg-[#EFE8D8] p-0.5 rounded-md">
            <button
              type="button"
              onClick={() => setShowPostWaypoints((v) => !v)}
              title="显示北宋官驿干道、关隘与漕运津渡"
              className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                showPostWaypoints
                  ? 'bg-[#78350F] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              驿道关津
            </button>
            <button
              type="button"
              onClick={() => setShowArcLabels((v) => !v)}
              title="显示或隐藏路线纪年注记"
              className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                showArcLabels
                  ? 'bg-[#1B6A53] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              纪年注记
            </button>
            <button
              type="button"
              onClick={() => onToggleLayer('showModernNames')}
              title="显示古今地名对照"
              className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                layers.showModernNames
                  ? 'bg-[#9A3412] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              今名
            </button>
            <button
              type="button"
              onClick={() => onToggleLayer('showFullTrajectory')}
              title="显示全览行程虚线"
              className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                layers.showFullTrajectory
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              全览
            </button>
          </div>

          <button
            type="button"
            data-testid="toggle-inspector-btn"
            onClick={onToggleInspector}
            title={
              isInspectorOpen
                ? '收起右侧考据面板，居中全幅赏图'
                : '展开右侧路线与考据面板'
            }
            className="px-2.5 py-1 text-xs font-medium text-[#44403C] hover:text-[#1C1917] bg-[#F7F3EA] hover:bg-[#EAE0CE] border border-[#D6CBB8] rounded-md flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
          >
            {isInspectorOpen ? (
              <>
                <PanelRightClose className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">居中赏图</span>
              </>
            ) : (
              <>
                <PanelRightOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">展开考据</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Seamless Edge-to-Edge Archival Cartographic Scroll Canvas (Zero Side Gutters or Harsh Seams) */}
      <div className="relative flex-1 w-full min-h-[420px] overflow-hidden bg-[#E9EFEA]">
        {/* Classical Museum Double-Hairline Atlas Frame ("古籍双栏舆图版框") hugging the full viewport cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 border border-[#B8AC96]/70 rounded-[2px] z-[5]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B8AC96]/45 rounded-[1px] z-[5]"
        />

        <svg
          ref={svgRef}
          data-testid="northern-song-map-svg"
          viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}
          preserveAspectRatio="xMidYMid meet"
          className={`w-full h-full block overflow-visible ${
            zoom > 1
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-default'
          }`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onDoubleClick={handleDoubleClick}
          role="img"
          aria-label="北宋时期苏轼生平水陆驿道与地形浮雕交互地图"
        >
          <defs>
            {/* Atmospheric backdrop matched to the exact edge pigments of the relief basemap (#EBF0EA left -> #D8E7E4 lower-right sea) */}
            <linearGradient
              id="scrollPaperSeaBg"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ECF1EB" />
              <stop offset="48%" stopColor="#E9EFEA" />
              <stop offset="78%" stopColor="#DFECE9" />
              <stop offset="100%" stopColor="#D4E4E1" />
            </linearGradient>

            {/* 4-sided soft edge feather mask (X * Y) so all four edges of the 900x1200 relief plate dissolve imperceptibly */}
            <linearGradient id="basemapFadeX" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="black" />
              <stop offset="4.5%" stopColor="white" />
              <stop offset="95.5%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>
            <linearGradient id="basemapFadeY" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="black" />
              <stop offset="2.8%" stopColor="white" />
              <stop offset="97.2%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>
            <mask id="basemapMaskY">
              <rect
                x={0}
                y={0}
                width={MAP_CORE_W}
                height={MAP_CORE_H}
                fill="url(#basemapFadeY)"
              />
            </mask>
            <mask id="basemapSeamlessMask">
              <rect
                x={0}
                y={0}
                width={MAP_CORE_W}
                height={MAP_CORE_H}
                fill="url(#basemapFadeX)"
                mask="url(#basemapMaskY)"
              />
            </mask>

            {/* Subtle Song Dynasty "计里画方" cartographic grid pattern */}
            <pattern
              id="songGraticule"
              width="75"
              height="75"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 75 0 L 0 0 0 75"
                fill="none"
                stroke="#78716C"
                strokeWidth="0.65"
                strokeOpacity="0.11"
              />
            </pattern>

            {/* Three-Period Arrowhead Markers */}
            {THREE_PERIOD_LEGEND.map((p) => (
              <marker
                key={p.arrowId}
                id={p.arrowId}
                viewBox="0 0 12 12"
                refX="8"
                refY="6"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 2 L 10 6 L 1 10 L 3 6 Z" fill={p.color} />
              </marker>
            ))}

            {/* Path definitions for curved <textPath> labels */}
            {CURVED_TRAJECTORY_ARCS.map((arc) => (
              <path
                key={`def-${arc.id}`}
                id={`text-path-${arc.id}`}
                d={arc.textPathD || arc.d}
              />
            ))}

            {/* Soft drop shadow for city markers */}
            <filter id="nodeShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="1.5"
                stdDeviation="2"
                floodColor="#000000"
                floodOpacity="0.28"
              />
            </filter>
          </defs>

          {/* Layer 0: Static Full-Bleed Seamless Cartographic Backdrop (never runs out during pan/zoom) */}
          <rect
            x={-1200}
            y={-400}
            width={3400}
            height={2200}
            fill="url(#scrollPaperSeaBg)"
            className="pointer-events-none"
          />

          {/* Layer 1: Interactive Pannable & Zoomable Map Layer centered cleanly at (450, 600) */}
          <g
            data-testid="map-pan-zoom-layer"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: '450px 600px',
              transition: isDragging
                ? 'none'
                : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Classical "计里画方" Grid moves organically with the map terrain */}
            <rect
              x={-1200}
              y={-400}
              width={3400}
              height={2200}
              fill="url(#songGraticule)"
              className="pointer-events-none"
            />

            {/* 1. High-Resolution Shaded Relief Topographic Base Map (4-Sided Soft Feather) */}
            <image
              href={RELIEF_BASEMAP_URL}
              x={0}
              y={0}
              width={MAP_CORE_W}
              height={MAP_CORE_H}
              preserveAspectRatio="none"
              mask="url(#basemapSeamlessMask)"
            />

            {/* 1.5. Subtle Northern Song Surrounding Geographic Context (Seas & Neighboring Polities) */}
            <g
              className="pointer-events-none"
              fontFamily="Noto Serif SC, serif"
              fillOpacity={0.56}
              letterSpacing="0.32em"
            >
              <text x={592} y={178} fontSize={18} fill="#78716C" fontWeight={600}>
                辽
              </text>
              <text x={282} y={358} fontSize={16} fill="#78716C" fontWeight={600}>
                西夏
              </text>
              <text x={68} y={620} fontSize={16} fill="#78716C" fontWeight={600}>
                吐蕃
              </text>
              <text x={118} y={930} fontSize={16} fill="#78716C" fontWeight={600}>
                大理
              </text>
              <text x={718} y={316} fontSize={14.5} fill="#52767D" fontStyle="italic">
                渤海
              </text>
              <text x={838} y={655} fontSize={15} fill="#52767D" fontStyle="italic">
                东海
              </text>
              <text x={675} y={1088} fontSize={15} fill="#52767D" fontStyle="italic">
                南海
              </text>
            </g>

            {/* 2.5. Canonical Northern Song Postal Road & Canal Trunk Network */}
            {showPostWaypoints && (
              <g
                data-testid="northern-song-postal-network-layer"
                className="pointer-events-none"
              >
                {NORTHERN_SONG_POSTAL_NETWORK.map((trunk) => {
                  const isWater =
                    trunk.routeType === '漕运水道' ||
                    trunk.routeType === '江海航路';
                  return (
                    <g key={trunk.id} data-postal-trunk-id={trunk.id}>
                      <path
                        d={trunk.d}
                        fill="none"
                        stroke="#F5E8C7"
                        strokeWidth={2.8}
                        strokeOpacity={0.38}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={trunk.d}
                        fill="none"
                        stroke={isWater ? '#25638A' : '#78350F'}
                        strokeWidth={1.35}
                        strokeOpacity={0.42}
                        strokeDasharray={isWater ? '5 3' : '2.5 2.5'}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {/* 3. Authentic Multi-Waypoint Post-Road & Waterway Trajectory Paths */}
            <g>
              {CURVED_TRAJECTORY_ARCS.map((arc) => {
                const periodMeta = THREE_PERIOD_LEGEND.find(
                  (p) => p.id === arc.period
                )!;
                const isPreviousCompleted = arc.toStopIndex < activeStopIndex;
                const isCurrentLeg = arc.toStopIndex === activeStopIndex;
                const isInTransitLeg =
                  isCurrentLeg && legProgress > 0.005 && legProgress < 0.995;
                const isCompleted =
                  isPreviousCompleted ||
                  (isCurrentLeg && legProgress >= 0.995);
                const isFuture = arc.toStopIndex > activeStopIndex;
                const isPeriodFilteredOut =
                  selectedPeriod !== 'all' && selectedPeriod !== arc.period;

                if (isFuture && (isPlaying || !layers.showFullTrajectory)) {
                  return null;
                }

                const activePartialD =
                  isCurrentLeg && legProgress < 0.995
                    ? getPartialSvgPath(
                        arc.d,
                        Math.max(0.01, Math.min(1, legProgress))
                      )
                    : arc.d;

                const strokeOpacity = isPeriodFilteredOut
                  ? 0.14
                  : isInTransitLeg
                  ? 1
                  : isCompleted
                  ? 0.9
                  : 0.36;

                return (
                  <g
                    key={arc.id}
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onFocusCity(null);
                      onSelectStop(arc.toStopIndex);
                    }}
                  >
                    {/* Faint dashed post-road guide for current leg while paused */}
                    {isCurrentLeg &&
                      !isPlaying &&
                      layers.showFullTrajectory &&
                      legProgress < 0.995 && (
                        <path
                          d={arc.d}
                          fill="none"
                          stroke={periodMeta.color}
                          strokeWidth={1.6}
                          strokeOpacity={0.25}
                          strokeDasharray="4 3"
                        />
                      )}

                    {/* Subtle parchment casing under completed/active post-road for terrain legibility */}
                    {(isCompleted || isInTransitLeg) && !isPeriodFilteredOut && (
                      <path
                        d={activePartialD}
                        fill="none"
                        stroke="#F5E8C7"
                        strokeWidth={isInTransitLeg ? 6.2 : 4.2}
                        strokeOpacity={isInTransitLeg ? 0.85 : 0.55}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {/* Main Authentic Post-Road / Waterway Trajectory Line */}
                    {(!isCurrentLeg || legProgress > 0.005) && (
                      <path
                        d={activePartialD}
                        fill="none"
                        stroke={periodMeta.color}
                        strokeWidth={
                          isInTransitLeg ? 3.3 : isCompleted ? 2.4 : 1.5
                        }
                        strokeOpacity={strokeOpacity}
                        strokeDasharray={isFuture ? '5 4' : undefined}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        markerEnd={
                          !isCurrentLeg || legProgress > 0.03
                            ? `url(#${periodMeta.arrowId})`
                            : undefined
                        }
                      />
                    )}

                    {/* Curved <textPath> Historical Annotation along the Corridor */}
                    {showArcLabels &&
                      !isPeriodFilteredOut &&
                      (isCompleted ||
                        (isCurrentLeg && legProgress >= 0.25) ||
                        (isFuture &&
                          !isPlaying &&
                          layers.showFullTrajectory)) && (
                        <text
                          dy={-4}
                          fill={isInTransitLeg ? '#7F1D1D' : '#1C1917'}
                          fillOpacity={
                            isCompleted || isInTransitLeg ? 0.92 : 0.62
                          }
                          fontSize={11.2}
                          fontWeight={isInTransitLeg ? 700 : 600}
                          fontFamily="Noto Serif SC, serif"
                          stroke="#EAD8B3"
                          strokeWidth={3.2}
                          paintOrder="stroke"
                        >
                          <textPath
                            href={`#text-path-${arc.id}`}
                            startOffset={arc.textOffset || '12%'}
                          >
                            {arc.label}
                          </textPath>
                        </text>
                      )}
                  </g>
                );
              })}
            </g>

            {/* 3.5. Intermediate Historical Post-Stations, Mountain Passes & Waterway Crossings */}
            {showPostWaypoints && (
              <g data-testid="historical-post-waypoints-layer">
                {HISTORICAL_POST_WAYPOINTS.map((wp) => {
                  const isOnActiveLeg =
                    wp.legIndices.includes(activeStopIndex);
                  const isOnCompletedLeg = wp.legIndices.some(
                    (idx) => idx <= activeStopIndex
                  );

                  if (
                    !isOnCompletedLeg &&
                    (isPlaying || !layers.showFullTrajectory)
                  ) {
                    return null;
                  }

                  let lx = 0;
                  let ly = 0;
                  let anchor: 'start' | 'middle' | 'end' = 'middle';
                  if (wp.labelPosition === 'left') {
                    lx = -7;
                    ly = 4;
                    anchor = 'end';
                  } else if (wp.labelPosition === 'right') {
                    lx = 7;
                    ly = 4;
                    anchor = 'start';
                  } else if (wp.labelPosition === 'top') {
                    lx = 0;
                    ly = -7;
                    anchor = 'middle';
                  } else {
                    lx = 0;
                    ly = 14;
                    anchor = 'middle';
                  }

                  return (
                    <g
                      key={wp.id}
                      data-waypoint-id={wp.id}
                      data-waypoint-active-leg={
                        isOnActiveLeg ? 'true' : 'false'
                      }
                      transform={`translate(${wp.x}, ${wp.y})`}
                      className="pointer-events-none"
                      style={{
                        opacity: isOnActiveLeg
                          ? 1
                          : isOnCompletedLeg
                          ? 0.85
                          : 0.5,
                      }}
                    >
                      <polygon
                        points={
                          isOnActiveLeg
                            ? '0,-5.2 5.2,0 0,5.2 -5.2,0'
                            : '0,-3.8 3.8,0 0,3.8 -3.8,0'
                        }
                        fill={isOnActiveLeg ? '#FEF3C7' : '#FAF5E8'}
                        stroke={isOnActiveLeg ? '#9A3412' : '#57534E'}
                        strokeWidth={isOnActiveLeg ? 1.8 : 1.3}
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor={anchor}
                        fill={isOnActiveLeg ? '#7C2D12' : '#44403C'}
                        fontSize={isOnActiveLeg ? 12 : 11}
                        fontWeight={isOnActiveLeg ? 700 : 600}
                        fontFamily="Noto Serif SC, serif"
                        stroke="#F2E6CE"
                        strokeWidth={2.8}
                        paintOrder="stroke"
                      >
                        {wp.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* 4. White-Ringed Primary City Hub Nodes & Classical Typography Labels */}
            <g>
              {(() => {
                const activeTargetCityId = getActiveTargetCityId(
                  activeStopIndex,
                  legProgress
                );
                return RELIEF_MAP_CITIES.map((city) => {
                  const isCurrentCity = city.id === activeTargetCityId;
                  const isHovered = hoveredCityId === city.id;

                  let labelDx = 0;
                  let labelDy = 0;
                  let textAnchor: 'start' | 'middle' | 'end' = 'middle';

                  switch (city.labelPosition) {
                    case 'left':
                      labelDx = -12;
                      labelDy = 6;
                      textAnchor = 'end';
                      break;
                    case 'right':
                      labelDx = 13;
                      labelDy = 6;
                      textAnchor = 'start';
                      break;
                    case 'top':
                      labelDx = 0;
                      labelDy = -13;
                      textAnchor = 'middle';
                      break;
                    case 'bottom':
                      labelDx = 0;
                      labelDy = 24;
                      textAnchor = 'middle';
                      break;
                    case 'bottom-left':
                      labelDx = -10;
                      labelDy = 20;
                      textAnchor = 'end';
                      break;
                    case 'top-right':
                      labelDx = 10;
                      labelDy = -10;
                      textAnchor = 'start';
                      break;
                  }

                  const displayLabel = layers.showModernNames
                    ? `${city.name} (${city.modernName})`
                    : city.name;

                  const cityRoutes = getCityAssociatedRoutes(city.id);
                  const isFocusedOriginOrTransit =
                    focusedCityId === city.id &&
                    !isCurrentCity &&
                    cityRoutes.some((r) => r.stopIndex === activeStopIndex);
                  const focusedRouteIdx = cityRoutes.findIndex(
                    (r) => r.stopIndex === activeStopIndex
                  );
                  const focusedRoute =
                    focusedRouteIdx >= 0 ? cityRoutes[focusedRouteIdx] : null;

                  return (
                    <g
                      key={city.id}
                      data-city-id={city.id}
                      data-city-active={isCurrentCity ? 'true' : 'false'}
                      data-city-focused={
                        focusedCityId === city.id ? 'true' : 'false'
                      }
                      transform={`translate(${city.x}, ${city.y})`}
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextStopIdx = getNextStopIndexForCityClick(
                          city.id,
                          activeStopIndex,
                          focusedCityId
                        );
                        onFocusCity(city.id);
                        onSelectStop(nextStopIdx);
                      }}
                      onMouseEnter={() => setHoveredCityId(city.id)}
                      onMouseLeave={() => setHoveredCityId(null)}
                    >
                      {/* Active Stop Arrival Halo */}
                      {isCurrentCity && (
                        <>
                          <circle
                            r={19}
                            fill="#A62B2B"
                            fillOpacity={0.22}
                          />
                          <circle
                            r={13}
                            fill="none"
                            stroke="#A62B2B"
                            strokeWidth={2}
                            strokeDasharray="4 2"
                          />
                        </>
                      )}

                      {/* Secondary Focus Ring for departure or transit leg */}
                      {isFocusedOriginOrTransit && (
                        <>
                          <circle
                            r={16}
                            fill="#D97706"
                            fillOpacity={0.18}
                          />
                          <circle
                            r={11.5}
                            fill="none"
                            stroke="#9A3412"
                            strokeWidth={1.8}
                            strokeDasharray="3 2"
                          />
                        </>
                      )}

                      {/* Crisp White-Filled Circle */}
                      <circle
                        r={
                          isCurrentCity
                            ? 8.5
                            : isFocusedOriginOrTransit || isHovered
                            ? 6.8
                            : 5.8
                        }
                        fill={isCurrentCity ? '#FEF2F2' : '#FFFDF9'}
                        stroke={
                          isCurrentCity
                            ? '#A62B2B'
                            : isFocusedOriginOrTransit
                            ? '#9A3412'
                            : '#1C1917'
                        }
                        strokeWidth={isCurrentCity ? 3 : 2.2}
                        filter="url(#nodeShadow)"
                      />

                      {/* City Name Label */}
                      <text
                        x={labelDx}
                        y={labelDy}
                        textAnchor={textAnchor}
                        fill={isCurrentCity ? '#881337' : '#1C1917'}
                        fontSize={isCurrentCity ? 20.5 : 18.5}
                        fontWeight={isCurrentCity ? 700 : 600}
                        fontFamily="Noto Serif SC, serif"
                        stroke="#EFE4CC"
                        strokeWidth={4}
                        paintOrder="stroke"
                      >
                        {displayLabel}
                      </text>

                      {/* Compact On-Map Cycle Indicator for Multi-Route City (Scheme B) */}
                      {focusedCityId === city.id &&
                        cityRoutes.length > 1 &&
                        focusedRoute && (
                          <g transform="translate(0, 26)">
                            <rect
                              x={-54}
                              y={-10}
                              width={108}
                              height={16}
                              rx={3}
                              fill="#1C1917"
                              fillOpacity={0.86}
                              stroke="#F5E8C7"
                              strokeWidth={0.9}
                            />
                            <text
                              x={0}
                              y={1.5}
                              textAnchor="middle"
                              fill="#FEF3C7"
                              fontSize={9.5}
                              fontWeight={600}
                              fontFamily="Noto Serif SC, serif"
                            >
                              {`${focusedRoute.role} ${focusedRouteIdx + 1}/${cityRoutes.length} · 再点切换`}
                            </text>
                          </g>
                        )}

                      {/* Special Birth/Death Red Callout */}
                      {isCurrentCity && city.specialBadge && (
                        <g
                          transform={
                            city.id === 'meizhou'
                              ? 'translate(-44, 14)'
                              : 'translate(-46, 12)'
                          }
                        >
                          {city.specialBadge
                            .split('\n')
                            .map((line, lIdx) => (
                              <text
                                key={line}
                                x={0}
                                y={lIdx * 15 + 12}
                                textAnchor="middle"
                                fill="#991B1B"
                                fontSize={12.5}
                                fontWeight={700}
                                fontFamily="Noto Serif SC, serif"
                                stroke="#F5EBDC"
                                strokeWidth={3}
                                paintOrder="stroke"
                              >
                                {line}
                              </text>
                            ))}
                        </g>
                      )}
                    </g>
                  );
                });
              })()}
            </g>

            {/* 5. Live Animated Circular Traveler Marker locked to the growing tip of the trajectory line */}
            <g
              data-testid="traveler-marker-dot"
              transform={`translate(${travelerXY[0]}, ${travelerXY[1]})`}
              className="pointer-events-none"
            >
              <circle r={15} fill="#A62B2B" fillOpacity={0.25} />
              <circle
                r={7}
                fill="#A62B2B"
                stroke="#FFFDF9"
                strokeWidth={2.6}
                filter="url(#nodeShadow)"
              />
              <circle r={2.5} fill="#FEF2F2" />

              <rect
                x={-88}
                y={-38}
                width={176}
                height={22}
                rx={4}
                fill="#1C1917"
                fillOpacity={0.92}
                stroke="#F7F3EA"
                strokeWidth={1.2}
              />
              <text
                x={0}
                y={-23}
                textAnchor="middle"
                fill="#F7F3EA"
                fontSize={11.2}
                fontWeight={600}
                fontFamily="Noto Serif SC, serif"
              >
                {legProgress < 0.96 && activeStopIndex > 0
                  ? transitWaypointName
                    ? `${activeStop.yearStart}年 · 经${transitWaypointName}赴${activeStop.shortSongName}`
                    : `${activeStop.yearStart}年 · 赴${activeStop.shortSongName}`
                  : `${activeStop.yearStart}年 · ${activeStop.shortSongName}`}
              </text>
            </g>

          </g>

        </svg>

        {/* Layer 2: Fixed Frame-Anchored Cartographic Chrome / HUD Layer (Hugs the inner double-hairline border at every viewport width) */}
        <div
          data-testid="map-static-hud-layer"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {/* Fixed Top-Left Calligraphy Title, Vermilion Seal & Interactive 3-Period Route Legend */}
          <div
            data-testid="map-static-title-legend"
            className={`absolute top-5 left-5 transition-colors duration-200 ${
              zoom !== 1 || pan.x !== 0 || pan.y !== 0
                ? 'bg-[#ECF1EB]/88 backdrop-blur-[2px] border border-[#CFC3AD]/85 rounded-lg px-3 py-2.5 shadow-sm'
                : ''
            }`}
          >
            <div className="flex items-start gap-2">
              <h1
                className="font-serif text-[25px] sm:text-[28px] leading-none font-bold tracking-[0.04em] text-[#1E6F56]"
                style={{
                  textShadow:
                    '0 0 6px #ECF1EB, 0 0 2px #ECF1EB, 1px 1px 0 #ECF1EB',
                }}
              >
                苏东坡人生轨迹
              </h1>
              {/* Classical Vermilion Collector Seal ("东坡行旅") */}
              <div
                aria-hidden="true"
                className="w-[26px] h-[26px] shrink-0 rounded-[3px] bg-[#9A3412]/92 p-[2px] shadow-xs mt-0.5"
              >
                <div className="w-full h-full rounded-[1.5px] border border-[#F7F3EA]/75 flex flex-col items-center justify-center leading-none text-[#F7F3EA] font-serif text-[9px] font-bold">
                  <span>东坡</span>
                  <span className="mt-[1px]">行旅</span>
                </div>
              </div>
            </div>

            <p
              className="mt-1 font-serif text-[19px] sm:text-[22px] leading-tight font-bold tracking-[0.06em] text-[#1E6F56]"
              style={{
                textShadow:
                  '0 0 6px #ECF1EB, 0 0 2px #ECF1EB, 1px 1px 0 #ECF1EB',
              }}
            >
              北宋驿道水路图
            </p>

            {/* Interactive Route Legend */}
            <div className="mt-2.5 space-y-1 pointer-events-auto">
              <div
                className="font-serif text-[11px] font-semibold text-[#292524] pointer-events-none"
                style={{ textShadow: '0 0 5px #ECF1EB, 0 0 2px #ECF1EB' }}
              >
                线路与驿道关津说明
              </div>

              {THREE_PERIOD_LEGEND.map((item) => {
                const isDimmed =
                  selectedPeriod !== 'all' && selectedPeriod !== item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPeriod((prev) =>
                        prev === item.id ? 'all' : item.id
                      );
                    }}
                    className={`flex items-center gap-2 text-left transition-opacity cursor-pointer group ${
                      isDimmed ? 'opacity-35 hover:opacity-75' : 'opacity-100'
                    }`}
                  >
                    <svg
                      width="32"
                      height="12"
                      viewBox="0 0 48 18"
                      className="shrink-0"
                      aria-hidden="true"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="47"
                        height="17"
                        fill="#F7F8F6"
                        stroke="#57534E"
                        strokeWidth="1"
                      />
                      <line
                        x1="5"
                        y1="9"
                        x2="37"
                        y2="9"
                        stroke={item.color}
                        strokeWidth="2.4"
                      />
                      <path
                        d="M 34 4.5 L 43 9 L 34 13.5 L 36.2 9 Z"
                        fill={item.color}
                      />
                    </svg>
                    <span
                      className="font-serif text-[11.5px] font-medium text-[#1C1917] group-hover:text-[#9A3412] transition-colors"
                      style={{ textShadow: '0 0 5px #ECF1EB, 0 0 2px #ECF1EB' }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}

              {/* Post-Station / Pass Waypoint & Postal Trunk Legend Row */}
              <div className="flex items-center gap-2 pointer-events-none">
                <svg
                  width="32"
                  height="12"
                  viewBox="0 0 48 18"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <rect
                    x="0.5"
                    y="0.5"
                    width="47"
                    height="17"
                    fill="#F7F8F6"
                    stroke="#57534E"
                    strokeWidth="1"
                  />
                  <line
                    x1="6"
                    y1="9"
                    x2="42"
                    y2="9"
                    stroke="#78350F"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <polygon
                    points="24,4.5 28.5,9 24,13.5 19.5,9"
                    fill="#FEF3C7"
                    stroke="#78350F"
                    strokeWidth="1.6"
                  />
                </svg>
                <span
                  className="font-serif text-[11px] font-medium text-[#44403C]"
                  style={{ textShadow: '0 0 5px #ECF1EB, 0 0 2px #ECF1EB' }}
                >
                  北宋官驿干道 · 漕运水路 · 驿站关津
                </span>
              </div>
            </div>
          </div>

          {/* Fixed Left Vertical Colophon snugly aligned along the left double-hairline frame */}
          <div
            data-testid="map-static-colophon"
            className="hidden sm:block absolute left-5 top-[58%] -translate-y-1/2"
          >
            <p
              className="font-serif text-[11px] leading-none tracking-[0.22em] text-[#78716C]/75 select-none"
              style={{
                writingMode: 'vertical-rl',
                textShadow: '0 0 5px #ECF1EB, 0 0 2px #ECF1EB',
              }}
            >
              据元丰九域志 · 庆历黄河故道与官驿漕运考绘
            </p>
          </div>

          {/* Fixed Bottom-Right Architectural Compass Rose ("N") & Dynamic Song Li Cartographic Scale */}
          <div
            data-testid="map-static-compass"
            className={`absolute bottom-5 right-5 flex flex-col items-center transition-colors duration-200 ${
              zoom !== 1 || pan.x !== 0 || pan.y !== 0
                ? 'bg-[#DCEAE7]/88 backdrop-blur-[2px] border border-[#B8AC96]/85 rounded-md px-2.5 py-1.5 shadow-sm'
                : ''
            }`}
          >
            <svg
              width="124"
              height="74"
              viewBox="-62 -36 124 74"
              aria-hidden="true"
              className="block overflow-visible"
            >
              <text
                x="0"
                y="-19"
                textAnchor="middle"
                fill="#334155"
                fontSize="14"
                fontWeight="700"
                fontFamily="Noto Serif SC, serif"
                stroke="#DCEAE7"
                strokeWidth="2.5"
                paintOrder="stroke"
              >
                N
              </text>
              <circle
                cx="0"
                cy="0"
                r="13.5"
                fill="#F7F8F6"
                fillOpacity="0.72"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <path
                d="M 0 -15 L -6 9.5 L 0 4.5 Z"
                fill="#CBD5E1"
                stroke="#334155"
                strokeWidth="1.15"
              />
              <path
                d="M 0 -15 L 6 9.5 L 0 4.5 Z"
                fill="#334155"
                stroke="#334155"
                strokeWidth="1.15"
              />

              {/* Dynamic Scale Bar updating live with zoom */}
              <g transform="translate(-44, 23)">
                <line
                  x1="0"
                  y1="0"
                  x2="88"
                  y2="0"
                  stroke="#57534E"
                  strokeWidth="1.2"
                />
                <line
                  x1="0"
                  y1="-3.5"
                  x2="0"
                  y2="3.5"
                  stroke="#57534E"
                  strokeWidth="1.2"
                />
                <line
                  x1="44"
                  y1="-2.5"
                  x2="44"
                  y2="2.5"
                  stroke="#57534E"
                  strokeWidth="1"
                />
                <line
                  x1="88"
                  y1="-3.5"
                  x2="88"
                  y2="3.5"
                  stroke="#57534E"
                  strokeWidth="1.2"
                />
                <text
                  x="44"
                  y="13"
                  textAnchor="middle"
                  fill="#44403C"
                  fontSize="9.5"
                  fontFamily="Noto Serif SC, serif"
                  stroke="#DCEAE7"
                  strokeWidth="2.5"
                  paintOrder="stroke"
                >
                  {zoom === 1
                    ? '计里画方 · 每方约五百宋里'
                    : `每方约 ${Math.round(500 / zoom)} 宋里`}
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Minimal Floating Zoom & Camera Controls (Tucked Neatly Inside Double-Hairline Frame) */}
        <div className="absolute bottom-5 left-5 z-10 flex items-center gap-0.5 bg-[#FBF9F5]/92 backdrop-blur-[2px] border border-[#CFC3AD] rounded-md p-1 shadow-sm">
          <button
            type="button"
            onClick={() => onToggleLayer('cameraFollow')}
            aria-label="切换镜头自动跟随"
            title="镜头跟随苏轼行迹"
            className={`px-2 py-1 text-xs font-medium rounded flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 ${
              layers.cameraFollow
                ? 'bg-[#1B6A53] text-white'
                : 'text-[#44403C] hover:bg-[#EAE0CE]'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>跟随</span>
          </button>
          <button
            type="button"
            onClick={() => stepZoom(0.3)}
            disabled={zoom >= 2.8}
            aria-label="放大舆图"
            title="放大舆图（支持滚轮或双击缩放，放大后可拖拽漫游）"
            className="p-1.5 text-[#44403C] hover:bg-[#EAE0CE] disabled:opacity-35 rounded transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => stepZoom(-0.3)}
            disabled={zoom <= 1}
            aria-label="缩小舆图"
            title="缩小舆图"
            className="p-1.5 text-[#44403C] hover:bg-[#EAE0CE] disabled:opacity-35 rounded transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="重置舆图视野"
            title="重置视野"
            className="p-1.5 text-[#44403C] hover:bg-[#EAE0CE] disabled:opacity-35 rounded transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
