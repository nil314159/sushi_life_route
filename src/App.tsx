import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { SU_SHI_STOPS, LifePhaseId } from './data/suShiChronicle';
import {
  CURVED_TRAJECTORY_ARCS,
  RELIEF_MAP_CITIES,
  STOP_TARGET_CITY_ID,
  getCityAssociatedRoutes,
} from './data/reliefMapLayout';
import {
  calculateCumulativeDistance,
  calculateLegDistanceKm,
  getSvgPathLength,
} from './utils/trajectoryMath';
import { guqinAudio } from './utils/guqinAudio';
import { NorthernSongMap, MapLayerState } from './components/NorthernSongMap';
import { TimelineController } from './components/TimelineController';
import { StopDetailInspector } from './components/StopDetailInspector';
import { TheaterVideoStudio } from './components/TheaterVideoStudio';
import { ChronicleHandscrollView } from './components/ChronicleHandscrollView';
import { PoetryCatalogView } from './components/PoetryCatalogView';

type ActiveTab = 'map' | 'theater' | 'chronicle' | 'poetry';

export default function App() {
  const isAutoStart = useMemo(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('autostart') === '1';
    }
    return false;
  }, []);

  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  // When autostart=1, start at leg 1 (眉州 -> 开封) with progress 0; otherwise default to #10 黄州（东坡） completed (progress 1)
  const [activeStopIndex, setActiveStopIndex] = useState<number>(
    isAutoStart ? 1 : 9
  );
  const [legProgress, setLegProgress] = useState<number>(isAutoStart ? 0 : 1);
  const [isPlaying, setIsPlaying] = useState<boolean>(isAutoStart);
  const [isStepAnimating, setIsStepAnimating] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(false);
  const [selectedPhase, setSelectedPhase] = useState<LifePhaseId | 'all'>('all');
  const [focusedCityId, setFocusedCityId] = useState<string | null>(null);
  const [isInspectorOpen, setIsInspectorOpen] = useState<boolean>(false);

  const [mapLayers, setMapLayers] = useState<MapLayerState>({
    showModernNames: false,
    showFullTrajectory: true,
    cameraFollow: false,
  });

  // Authoritative animation refs for 60fps lockstep curve + marker updates
  const animRef = useRef<{
    stopIndex: number;
    progress: number;
    dwellMs: number;
  }>({
    stopIndex: isAutoStart ? 1 : 9,
    progress: isAutoStart ? 0 : 1,
    dwellMs: 0,
  });
  const lastFrameTimeRef = useRef<number | null>(null);

  // Keep animRef in sync when state is updated externally
  useEffect(() => {
    animRef.current.stopIndex = activeStopIndex;
    animRef.current.progress = legProgress;
  }, [activeStopIndex, legProgress]);

  // Smooth 60fps trajectory animation loop: drives both the growing curved arc and the moving dot together
  useEffect(() => {
    if (!isPlaying && !isStepAnimating) {
      lastFrameTimeRef.current = null;
      return;
    }

    let rafId: number;
    const step = (timestamp: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = timestamp;
      }
      const rawElapsed = timestamp - lastFrameTimeRef.current;
      const deltaMs = Math.min(64, Math.max(0, rawElapsed));
      lastFrameTimeRef.current = timestamp;

      const state = animRef.current;

      // Handle brief arrival dwell between consecutive legs during continuous playback
      if (isPlaying && state.dwellMs > 0) {
        state.dwellMs -= deltaMs * playbackSpeed;
        if (state.dwellMs <= 0) {
          state.dwellMs = 0;
          if (state.stopIndex >= SU_SHI_STOPS.length - 1) {
            if (isLooping) {
              state.stopIndex = 1;
              state.progress = 0;
              guqinAudio.playChord(1);
              setActiveStopIndex(1);
              setLegProgress(0);
            } else {
              setIsPlaying(false);
              return;
            }
          } else {
            const nextIdx = state.stopIndex + 1;
            state.stopIndex = nextIdx;
            state.progress = 0;
            guqinAudio.playChord(nextIdx);
            setActiveStopIndex(nextIdx);
            setLegProgress(0);
          }
        }
        rafId = requestAnimationFrame(step);
        return;
      }

      // If at stop 0 (birthplace Meizhou) during playback, immediately start Leg 1 (Meizhou -> Kaifeng)
      if (isPlaying && state.stopIndex === 0) {
        state.stopIndex = 1;
        state.progress = 0;
        setActiveStopIndex(1);
        setLegProgress(0);
        rafId = requestAnimationFrame(step);
        return;
      }

      // Compute natural duration proportional to the curved arc's visual length
      const activeArc = CURVED_TRAJECTORY_ARCS.find(
        (a) => a.toStopIndex === state.stopIndex
      );
      const arcLengthPx = activeArc ? getSvgPathLength(activeArc.d) : 280;
      const baseLegDurationMs = isPlaying
        ? Math.max(1350, Math.min(2900, arcLengthPx * 4.1)) / playbackSpeed
        : 780;

      const nextProg = state.progress + deltaMs / baseLegDurationMs;
      if (nextProg >= 1) {
        state.progress = 1;
        setLegProgress(1);

        if (isPlaying) {
          state.dwellMs = 520;
          rafId = requestAnimationFrame(step);
        } else {
          setIsStepAnimating(false);
        }
        return;
      }

      state.progress = nextProg;
      setLegProgress(nextProg);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isStepAnimating, playbackSpeed, isLooping]);

  const activeStop = SU_SHI_STOPS[activeStopIndex] || SU_SHI_STOPS[0];
  const prevStop =
    activeStopIndex > 0 ? SU_SHI_STOPS[activeStopIndex - 1] : undefined;

  const cumulativeStats = useMemo(
    () =>
      activeStopIndex <= 0
        ? calculateCumulativeDistance(SU_SHI_STOPS, 0, 0)
        : calculateCumulativeDistance(
            SU_SHI_STOPS,
            activeStopIndex - 1,
            legProgress
          ),
    [activeStopIndex, legProgress]
  );

  const currentLegKm = useMemo(
    () => (prevStop ? calculateLegDistanceKm(prevStop, activeStop) : 0),
    [prevStop, activeStop]
  );

  // Resolve active city hub & its associated multi-route list for Scheme A + B
  const inspectedCityId = useMemo(() => {
    if (focusedCityId) {
      const routes = getCityAssociatedRoutes(focusedCityId);
      if (routes.some((r) => r.stopIndex === activeStopIndex)) {
        return focusedCityId;
      }
    }
    return STOP_TARGET_CITY_ID[activeStopIndex] || 'huangzhou';
  }, [focusedCityId, activeStopIndex]);

  const inspectedCity = useMemo(
    () =>
      RELIEF_MAP_CITIES.find((c) => c.id === inspectedCityId) ||
      RELIEF_MAP_CITIES[0],
    [inspectedCityId]
  );

  const inspectedCityRoutes = useMemo(
    () => getCityAssociatedRoutes(inspectedCity.id),
    [inspectedCity.id]
  );

  const activeCityRouteIndex = useMemo(
    () =>
      Math.max(
        0,
        inspectedCityRoutes.findIndex((r) => r.stopIndex === activeStopIndex)
      ),
    [inspectedCityRoutes, activeStopIndex]
  );

  const handleSelectStop = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SU_SHI_STOPS.length - 1, index));
    animRef.current.dwellMs = 0;
    setActiveStopIndex(clamped);
    if (clamped === 0) {
      setLegProgress(1);
      setIsStepAnimating(false);
    } else {
      setLegProgress(0);
      setIsStepAnimating(true);
    }
    guqinAudio.playPluck(clamped);
  }, []);

  const handleSelectCityRoute = useCallback(
    (cityId: string, stopIndex: number) => {
      setFocusedCityId(cityId);
      handleSelectStop(stopIndex);
    },
    [handleSelectStop]
  );

  const handleCycleCityRoute = useCallback(() => {
    if (inspectedCityRoutes.length <= 1) return;
    const nextIdx = (activeCityRouteIndex + 1) % inspectedCityRoutes.length;
    setFocusedCityId(inspectedCity.id);
    handleSelectStop(inspectedCityRoutes[nextIdx].stopIndex);
  }, [
    inspectedCity.id,
    inspectedCityRoutes,
    activeCityRouteIndex,
    handleSelectStop,
  ]);

  const handleTogglePlay = useCallback(() => {
    setIsStepAnimating(false);
    setFocusedCityId(null);
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        animRef.current.dwellMs = 0;
        if (
          activeStopIndex === 0 ||
          (activeStopIndex >= SU_SHI_STOPS.length - 1 && legProgress >= 1)
        ) {
          setActiveStopIndex(1);
          setLegProgress(0);
          guqinAudio.playChord(1);
        } else if (legProgress >= 1) {
          const nextIdx = activeStopIndex + 1;
          setActiveStopIndex(nextIdx);
          setLegProgress(0);
          guqinAudio.playChord(nextIdx);
        } else {
          guqinAudio.playChord(activeStopIndex);
        }
      }
      return next;
    });
  }, [activeStopIndex, legProgress]);

  const handleStartFromBeginning = useCallback(() => {
    setIsStepAnimating(false);
    setFocusedCityId(null);
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      animRef.current = { stopIndex: 1, progress: 0, dwellMs: 0 };
      setActiveStopIndex(1);
      setLegProgress(0);
      setIsPlaying(true);
      guqinAudio.playChord(1);
    }
  }, [isPlaying]);

  const handlePrevStop = useCallback(() => {
    setIsPlaying(false);
    setFocusedCityId(null);
    animRef.current.dwellMs = 0;
    const prevIdx = Math.max(0, activeStopIndex - 1);
    setActiveStopIndex(prevIdx);
    if (prevIdx === 0) {
      setLegProgress(1);
      setIsStepAnimating(false);
    } else {
      setLegProgress(0);
      setIsStepAnimating(true);
    }
  }, [activeStopIndex]);

  const handleNextStop = useCallback(() => {
    setIsPlaying(false);
    setFocusedCityId(null);
    animRef.current.dwellMs = 0;
    const nextIdx =
      activeStopIndex >= SU_SHI_STOPS.length - 1
        ? isLooping
          ? 1
          : activeStopIndex
        : activeStopIndex + 1;
    setActiveStopIndex(nextIdx);
    setLegProgress(0);
    setIsStepAnimating(true);
  }, [activeStopIndex, isLooping]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setIsStepAnimating(false);
    setFocusedCityId(null);
    animRef.current = { stopIndex: 0, progress: 1, dwellMs: 0 };
    setActiveStopIndex(0);
    setLegProgress(1);
  }, []);

  const handleToggleAudio = useCallback(() => {
    setIsAudioEnabled((prev) => {
      const next = !prev;
      guqinAudio.setEnabled(next);
      return next;
    });
  }, []);

  const handleToggleMapLayer = useCallback((key: keyof MapLayerState) => {
    setMapLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleJumpToMapStop = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SU_SHI_STOPS.length - 1, index));
    animRef.current.dwellMs = 0;
    setFocusedCityId(null);
    setActiveStopIndex(clamped);
    if (clamped === 0) {
      setLegProgress(1);
      setIsStepAnimating(false);
    } else {
      setLegProgress(0);
      setIsStepAnimating(true);
    }
    setActiveTab('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div
      data-state={isPlaying ? 'playing' : 'paused'}
      className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1C1917]"
    >
      {/* Top Bar Contract: Strictly 1 row, 3 zones separated by gap-8 */}
      <header className="flex items-center justify-between gap-8 px-6 py-3 bg-[#FBF9F5] border-b border-[#D6CBB8] shrink-0">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('map');
          }}
          className="font-serif text-xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
        >
          东坡行旅图
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="主视图切换"
          className="flex items-center gap-6 text-sm font-medium text-[#57534E]"
        >
          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'map'
                ? 'text-[#1C1917] border-[#9A3412] font-semibold'
                : 'border-transparent hover:text-[#1C1917]'
            }`}
          >
            北宋舆图
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('theater')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'theater'
                ? 'text-[#1C1917] border-[#9A3412] font-semibold'
                : 'border-transparent hover:text-[#1C1917]'
            }`}
          >
            动图剧场
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chronicle')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'chronicle'
                ? 'text-[#1C1917] border-[#9A3412] font-semibold'
                : 'border-transparent hover:text-[#1C1917]'
            }`}
          >
            生平长卷
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('poetry')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'poetry'
                ? 'text-[#1C1917] border-[#9A3412] font-semibold'
                : 'border-transparent hover:text-[#1C1917]'
            }`}
          >
            诗词名篇
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleStartFromBeginning}
            className="px-4 py-1.5 text-xs font-medium text-[#F7F3EA] bg-[#9A3412] hover:bg-[#7F1D1D] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {isPlaying ? '暂停推演行迹' : '从头推演行迹'}
          </button>
        </div>
      </header>

      {/* Main Content Workspace */}
      {activeTab === 'map' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-5 py-3 flex flex-col">
          {/* Museum Folio Layout: Balanced 7:5 Split (Seamless Scroll Plate + Generous Curatorial Folio), or Centered Hanging-Scroll Gallery View */}
          <div
            className={
              isInspectorOpen
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch'
                : 'flex flex-col flex-1 items-center'
            }
          >
            <div
              className={`${
                isInspectorOpen
                  ? 'lg:col-span-7'
                  : 'w-full max-w-[820px]'
              } flex flex-col gap-2.5 lg:h-[calc(100vh-76px)] lg:min-h-[540px]`}
            >
              <div className="flex-1 min-h-0">
                <NorthernSongMap
                  stops={SU_SHI_STOPS}
                  activeStopIndex={activeStopIndex}
                  legProgress={legProgress}
                  isPlaying={isPlaying}
                  layers={mapLayers}
                  focusedCityId={focusedCityId}
                  inspectedCity={inspectedCity}
                  inspectedCityRoutes={inspectedCityRoutes}
                  activeCityRouteIndex={activeCityRouteIndex}
                  isInspectorOpen={isInspectorOpen}
                  onSelectStop={handleSelectStop}
                  onFocusCity={setFocusedCityId}
                  onCycleCityRoute={handleCycleCityRoute}
                  onToggleLayer={handleToggleMapLayer}
                  onToggleInspector={() => setIsInspectorOpen((v) => !v)}
                />
              </div>

              {/* Compact Single-Row Transport Bar Directly Below Map */}
              <TimelineController
                stops={SU_SHI_STOPS}
                activeStopIndex={activeStopIndex}
                legProgress={legProgress}
                isPlaying={isPlaying}
                playbackSpeed={playbackSpeed}
                isLooping={isLooping}
                isAudioEnabled={isAudioEnabled}
                cumulativeSongLi={cumulativeStats.totalSongLi}
                onTogglePlay={handleTogglePlay}
                onSelectStop={(idx) => {
                  setFocusedCityId(null);
                  handleSelectStop(idx);
                }}
                onPrevStop={handlePrevStop}
                onNextStop={handleNextStop}
                onReset={handleReset}
                onChangeSpeed={setPlaybackSpeed}
                onToggleLoop={() => setIsLooping((l) => !l)}
                onToggleAudio={handleToggleAudio}
              />
            </div>

            {/* Right Curatorial Folio: Spacious Multi-Route City Switcher & Historical Reading Column */}
            {isInspectorOpen && (
              <div className="lg:col-span-5 lg:h-[calc(100vh-76px)] lg:min-h-[540px]">
                <StopDetailInspector
                  stops={SU_SHI_STOPS}
                  stop={activeStop}
                  prevStop={prevStop}
                  activeStopIndex={activeStopIndex}
                  legProgress={legProgress}
                  legDistanceKm={currentLegKm}
                  totalStops={SU_SHI_STOPS.length}
                  inspectedCity={inspectedCity}
                  inspectedCityRoutes={inspectedCityRoutes}
                  activeCityRouteIndex={activeCityRouteIndex}
                  onSelectCityRoute={handleSelectCityRoute}
                  onCycleCityRoute={handleCycleCityRoute}
                />
              </div>
            )}
          </div>
        </main>
      ) : (
        <>
          <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-5">
            {activeTab === 'theater' && (
              <TheaterVideoStudio
                stops={SU_SHI_STOPS}
                activeStopIndex={activeStopIndex}
                legProgress={legProgress}
                isPlaying={isPlaying}
                playbackSpeed={playbackSpeed}
                isAudioEnabled={isAudioEnabled}
                onTogglePlay={handleTogglePlay}
                onSelectStop={handleSelectStop}
                onPrevStop={handlePrevStop}
                onNextStop={handleNextStop}
                onReset={handleReset}
                onChangeSpeed={setPlaybackSpeed}
                onToggleAudio={handleToggleAudio}
              />
            )}

            {activeTab === 'chronicle' && (
              <ChronicleHandscrollView
                stops={SU_SHI_STOPS}
                activeStopIndex={activeStopIndex}
                selectedPhase={selectedPhase}
                onSelectPhase={setSelectedPhase}
                onJumpToMapStop={handleJumpToMapStop}
              />
            )}

            {activeTab === 'poetry' && (
              <PoetryCatalogView
                stops={SU_SHI_STOPS}
                onJumpToMapStop={handleJumpToMapStop}
              />
            )}
          </main>

          {/* Quiet Archival Footer on Reading & Archive Views */}
          <footer className="mt-8 px-6 py-4 bg-[#EFE8D8] border-t border-[#D6CBB8] text-xs text-[#57534E]">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
              <span>
                底图考据：《元丰九域志》《中国历史地图集（北宋时期）》《苏轼年谱》（孔凡礼撰）
              </span>
              <span>
                “心似已灰之木，身如不系之舟。问汝平生功业，黄州惠州儋州。” —— 苏轼《自题金山画像》
              </span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
