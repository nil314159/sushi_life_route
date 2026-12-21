import React, { useState } from 'react';
import {
  BookOpen,
  ScrollText,
  Route,
  Ship,
  Anchor,
  Footprints,
  Home,
} from 'lucide-react';
import { TrajectoryStop } from '../data/suShiChronicle';
import {
  CURVED_TRAJECTORY_ARCS,
  MapHubCity,
  CityAssociatedRoute,
  CityRouteRole,
  getActiveWaypointNameOnLeg,
} from '../data/reliefMapLayout';
import { getStopThreePeriodCategory } from '../utils/trajectoryMath';

interface StopDetailInspectorProps {
  stops: TrajectoryStop[];
  stop: TrajectoryStop;
  prevStop?: TrajectoryStop;
  activeStopIndex: number;
  legProgress: number;
  legDistanceKm: number;
  totalStops: number;
  inspectedCity: MapHubCity;
  inspectedCityRoutes: CityAssociatedRoute[];
  activeCityRouteIndex: number;
  onSelectCityRoute: (cityId: string, stopIndex: number) => void;
  onCycleCityRoute: () => void;
}

type InspectorSubTab = 'chronicle' | 'poetry';

const ROLE_BADGE_STYLE: Record<CityRouteRole, string> = {
  抵达此地: 'bg-[#1E6F56] text-white',
  由此出发: 'bg-[#9A3412] text-white',
  途经此地: 'bg-[#1A4B6E] text-white',
  起点故里: 'bg-[#78350F] text-white',
};

export const StopDetailInspector: React.FC<StopDetailInspectorProps> = ({
  stops,
  stop,
  prevStop,
  activeStopIndex,
  legProgress,
  legDistanceKm,
  totalStops,
  inspectedCity,
  inspectedCityRoutes,
  activeCityRouteIndex,
  onSelectCityRoute,
  onCycleCityRoute,
}) => {
  const [subTab, setSubTab] = useState<InspectorSubTab>('chronicle');
  const [selectedWorkIndex, setSelectedWorkIndex] = useState(0);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const safeWork =
    selectedWorkIndex < stop.works.length
      ? stop.works[selectedWorkIndex]
      : stop.works[0];

  const activeArc =
    CURVED_TRAJECTORY_ARCS.find((a) => a.toStopIndex === activeStopIndex) ??
    null;
  const activePeriod = getStopThreePeriodCategory(activeStopIndex);
  const transitWaypointName = getActiveWaypointNameOnLeg(
    activeStopIndex,
    legProgress
  );

  return (
    <aside
      aria-label="当前行旅驿站考据与关联路线"
      className="bg-[#FBF9F5] border border-[#D6CBB8] rounded-lg flex flex-col h-full overflow-hidden"
    >
      {/* 1. Zero-Occlusion Multi-Route City Switcher (Scheme A + B, relocated off the map) */}
      {inspectedCityRoutes.length > 1 && (
        <div
          data-testid="city-route-switcher"
          className="px-4 py-3 bg-[#F4EFE4] border-b border-[#D6CBB8] space-y-2 shrink-0"
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-serif font-bold text-[#1C1917]">
              【{inspectedCity.name}】关联路线 ({activeCityRouteIndex + 1}/
              {inspectedCityRoutes.length})
            </span>
            <button
              type="button"
              data-testid="city-route-cycle-btn"
              onClick={onCycleCityRoute}
              className="px-2 py-0.5 text-[11px] font-medium bg-[#EAE0CE] hover:bg-[#DFD3BE] text-[#78350F] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              切换下一段 ↻
            </button>
          </div>

          <div className="max-h-36 overflow-y-auto space-y-1 pr-0.5">
            {inspectedCityRoutes.map((route) => {
              const isSelected = route.stopIndex === activeStopIndex;
              const stopMeta = stops[route.stopIndex] || stops[0];

              return (
                <button
                  key={`${inspectedCity.id}-stop-${route.stopIndex}`}
                  type="button"
                  data-city-route-option={`${inspectedCity.id}-${route.stopIndex}`}
                  onClick={() =>
                    onSelectCityRoute(inspectedCity.id, route.stopIndex)
                  }
                  className={`w-full text-left px-2.5 py-1.5 rounded border text-xs transition-colors flex items-center justify-between gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FBF9F5] border-[#9A3412] text-[#1C1917] font-semibold'
                      : 'bg-[#FBF9F5]/65 border-[#E5DEC9] text-[#57534E] hover:bg-[#EFE7D6] hover:text-[#1C1917]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-medium shrink-0 leading-none ${
                        ROLE_BADGE_STYLE[route.role]
                      }`}
                    >
                      {route.role}
                    </span>
                    <span className="truncate text-[11.5px]">
                      第{stopMeta.id}站 ({stopMeta.yearStart}) ·{' '}
                      {stopMeta.shortSongName}
                    </span>
                  </div>
                  {isSelected && (
                    <span className="text-[10px] text-[#9A3412] shrink-0">
                      当前
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Scrollable Station Summary & Tabbed Reading Area */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        {/* Clean Station Title Header */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E]">
            <span
              className="w-2 h-2 rounded-full inline-block shrink-0"
              style={{
                backgroundColor:
                  activePeriod === 'pre-utai'
                    ? '#48882B'
                    : activePeriod === 'huangzhou-yuanyou'
                    ? '#1A4B6E'
                    : '#A62B2B',
              }}
            />
            <span className="font-mono tabular-nums font-semibold text-[#9A3412]">
              驿站 {String(stop.id).padStart(2, '0')}/{totalStops}
            </span>
            <span aria-hidden="true">·</span>
            <span>{stop.reignEra}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{stop.ageRange}</span>
          </div>

          <h2 className="font-serif text-2xl font-bold text-[#1C1917] tracking-tight">
            {stop.songName}
          </h2>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
            <span>今{stop.modernName}</span>
            <span aria-hidden="true">·</span>
            <span>{stop.officialTitle}</span>
          </div>
        </div>

        {/* Concise Postal Corridor & Transport Line */}
        <div className="pt-3.5 border-t border-[#E5DEC9] space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 text-[#44403C]">
            <span className="flex items-center gap-1.5 font-medium">
              {stop.transportMode === '舟行水路' && (
                <Ship className="w-3.5 h-3.5 text-[#1A4B6E]" />
              )}
              {stop.transportMode === '渡海扁舟' && (
                <Anchor className="w-3.5 h-3.5 text-[#A62B2B]" />
              )}
              {stop.transportMode === '鞍马驿道' && (
                <Footprints className="w-3.5 h-3.5 text-[#78350F]" />
              )}
              {stop.transportMode === '水陆兼程' && (
                <Ship className="w-3.5 h-3.5 text-[#48882B]" />
              )}
              {stop.transportMode === '故里居停' && (
                <Home className="w-3.5 h-3.5 text-[#48882B]" />
              )}
              <span>{stop.transportMode}</span>
              {transitWaypointName && legProgress < 0.96 && (
                <span className="text-[#9A3412] font-semibold">
                  · 正经{transitWaypointName}
                </span>
              )}
            </span>

            {prevStop && legDistanceKm > 0 && (
              <span className="font-mono tabular-nums text-[11px] text-[#57534E] shrink-0">
                约 {(legDistanceKm * 2).toLocaleString()} 宋里
              </span>
            )}
          </div>

          {activeArc && (
            <div className="space-y-1 pt-0.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#9A3412]">
                <Route className="w-3.5 h-3.5 shrink-0" />
                <span>{activeArc.corridorName}</span>
              </div>
              <p className="text-xs font-serif text-[#44403C] leading-relaxed">
                {activeArc.waypointNames.join(' → ')}
              </p>
            </div>
          )}
        </div>

        {/* Clean 2-Tab Content Switch: Chronicle vs Poetry */}
        <div className="pt-2.5 border-t border-[#E5DEC9]">
          <div
            role="tablist"
            aria-label="驿站详情分栏"
            className="flex items-center gap-6 border-b border-[#E5DEC9] mb-3.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'chronicle'}
              onClick={() => setSubTab('chronicle')}
              className={`pb-2 text-xs font-medium flex items-center gap-1.5 border-b-2 transition-colors ${
                subTab === 'chronicle'
                  ? 'border-[#9A3412] text-[#1C1917] font-semibold'
                  : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>生平考据</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'poetry'}
              onClick={() => setSubTab('poetry')}
              className={`pb-2 text-xs font-medium flex items-center gap-1.5 border-b-2 transition-colors ${
                subTab === 'poetry'
                  ? 'border-[#9A3412] text-[#1C1917] font-semibold'
                  : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>代表诗文（{stop.works.length}）</span>
            </button>
          </div>

          {subTab === 'chronicle' && (
            <div className="space-y-3.5">
              {stop.featuredImage && !imgError[stop.featuredImage] && (
                <figure className="rounded overflow-hidden border border-[#DDD3C0] bg-[#EAE0CE]">
                  <img
                    src={stop.featuredImage}
                    alt={`${stop.songName} 北宋画卷意境图`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgError((prev) => ({
                        ...prev,
                        [stop.featuredImage!]: true,
                      }))
                    }
                    className="w-full h-36 object-cover"
                  />
                </figure>
              )}

              <p className="text-sm text-[#292524] leading-[1.8] font-serif">
                {stop.summary}
              </p>

              {activeArc && (
                <p className="text-xs text-[#57534E] leading-relaxed pt-2 border-t border-[#EFE8D8]">
                  <span className="font-semibold text-[#78350F]">驿路考：</span>
                  {activeArc.routeDescription}
                </p>
              )}

              <p className="text-xs text-[#57534E] leading-relaxed">
                <span className="font-semibold text-[#78350F]">舆地注：</span>
                {stop.historicalGeographyNote}
              </p>
            </div>
          )}

          {subTab === 'poetry' && safeWork && (
            <div className="space-y-3">
              {stop.works.length > 1 && (
                <div className="flex items-center gap-1">
                  {stop.works.map((w, idx) => {
                    const activeIdx =
                      selectedWorkIndex < stop.works.length
                        ? selectedWorkIndex
                        : 0;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedWorkIndex(idx)}
                        className={`px-2 py-0.5 text-[11px] rounded transition-colors ${
                          activeIdx === idx
                            ? 'bg-[#9A3412] text-[#F7F3EA]'
                            : 'bg-[#EFE8D8] text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        《{w.title.slice(0, 6)}
                        {w.title.length > 6 ? '…' : ''}》
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-base font-bold text-[#1C1917]">
                    《{safeWork.title}》
                  </h3>
                  <span className="text-[11px] text-[#57534E]">
                    {safeWork.genre} · {safeWork.year}
                  </span>
                </div>

                <blockquote className="font-serif text-[13.5px] text-[#1C1917] leading-loose whitespace-pre-line py-2.5 border-y border-[#E5DEC9]">
                  {safeWork.fullText}
                </blockquote>

                <p className="text-xs text-[#57534E] leading-relaxed">
                  题解：{safeWork.annotation}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
