import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Volume2,
  VolumeX,
  RotateCcw,
  List,
  X,
} from 'lucide-react';
import { TrajectoryStop } from '../data/suShiChronicle';

interface TimelineControllerProps {
  stops: TrajectoryStop[];
  activeStopIndex: number;
  legProgress: number;
  isPlaying: boolean;
  playbackSpeed: number;
  isLooping: boolean;
  isAudioEnabled: boolean;
  cumulativeSongLi: number;
  onTogglePlay: () => void;
  onSelectStop: (index: number) => void;
  onPrevStop: () => void;
  onNextStop: () => void;
  onReset: () => void;
  onChangeSpeed: (speed: number) => void;
  onToggleLoop: () => void;
  onToggleAudio: () => void;
}

export const TimelineController: React.FC<TimelineControllerProps> = ({
  stops,
  activeStopIndex,
  legProgress,
  isPlaying,
  playbackSpeed,
  isLooping,
  isAudioEnabled,
  cumulativeSongLi,
  onTogglePlay,
  onSelectStop,
  onPrevStop,
  onNextStop,
  onReset,
  onChangeSpeed,
  onToggleLoop,
  onToggleAudio,
}) => {
  const [showStopDrawer, setShowStopDrawer] = useState(false);
  const activeStop = stops[activeStopIndex] || stops[0];
  const progressValue =
    activeStopIndex <= 0
      ? 0
      : Number((activeStopIndex - 1 + legProgress).toFixed(2));

  return (
    <section
      aria-label="生平时间轴与动态推演控制栏"
      className="relative bg-[#FBF9F5] border border-[#D6CBB8] rounded-lg px-3.5 py-2.5"
    >
      {/* Optional Popover Quick-Jump Station Grid (Collapsed by default to keep map workspace serene) */}
      {showStopDrawer && (
        <div
          data-testid="stop-quick-jump-popover"
          className="absolute bottom-full left-0 right-0 mb-2 bg-[#FBF9F5] border border-[#C7B299] rounded-lg p-3 shadow-lg z-20"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-serif text-xs font-bold text-[#1C1917]">
              二十历史驿站直达（1037–1101）
            </span>
            <button
              type="button"
              onClick={() => setShowStopDrawer(false)}
              aria-label="关闭驿站目录"
              className="p-1 text-[#57534E] hover:text-[#1C1917] rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1">
            {stops.map((stop, idx) => {
              const isCurrent = idx === activeStopIndex;
              const isPassed = idx < activeStopIndex;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    onSelectStop(idx);
                    setShowStopDrawer(false);
                  }}
                  title={`${stop.id}. ${stop.shortSongName} (${stop.yearStart}年)`}
                  className={`py-1 px-1 rounded text-center transition-colors border ${
                    isCurrent
                      ? 'bg-[#9A3412] text-[#F7F3EA] border-[#9A3412] font-bold'
                      : isPassed
                      ? 'bg-[#EFE8D8] text-[#1C1917] border-[#D6CBB8] hover:border-[#9A3412]'
                      : 'bg-[#FBF9F5] text-[#57534E] border-[#E5DEC9] hover:border-[#9A3412]'
                  }`}
                >
                  <div className="text-[10px] font-mono tabular-nums leading-none">
                    {stop.yearStart}
                  </div>
                  <div className="text-[11px] font-serif truncate mt-0.5">
                    {stop.shortSongName.slice(0, 3)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sleek Single-Row Transport Bar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Transport Playback Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            className="px-3 py-1.5 bg-[#9A3412] hover:bg-[#7F1D1D] text-[#F7F3EA] text-xs font-medium rounded-md flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>暂停</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>播放</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPrevStop}
            disabled={activeStopIndex === 0}
            aria-label="上一驿站"
            title="上一站"
            className="p-1.5 bg-[#EFE8D8] hover:bg-[#E4DAC6] disabled:opacity-40 text-[#1C1917] rounded-md transition-colors"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onNextStop}
            disabled={activeStopIndex === stops.length - 1 && !isLooping}
            aria-label="下一驿站"
            title="下一站"
            className="p-1.5 bg-[#EFE8D8] hover:bg-[#E4DAC6] disabled:opacity-40 text-[#1C1917] rounded-md transition-colors"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="重置至起点眉州"
            title="重置至起点"
            className="p-1.5 bg-[#EFE8D8] hover:bg-[#E4DAC6] text-[#44403C] rounded-md transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center Scrubber Slider + Concise Active Station Readout */}
        <div className="flex-1 min-w-[210px] space-y-1">
          <div className="flex items-center justify-between gap-2 text-xs">
            <label
              htmlFor="trajectory-timeline-slider"
              className="font-serif font-semibold text-[#1C1917] truncate"
            >
              第 {activeStop.id}/{stops.length} 站 · {activeStop.yearStart}年{' '}
              {activeStop.shortSongName}
            </label>
            <span className="font-mono tabular-nums text-[11px] text-[#57534E] whitespace-nowrap shrink-0">
              累计{' '}
              <strong className="text-[#9A3412]">
                {cumulativeSongLi.toLocaleString()}
              </strong>{' '}
              宋里
            </span>
          </div>

          <input
            id="trajectory-timeline-slider"
            type="range"
            min={0}
            max={stops.length - 1}
            step={0.05}
            value={progressValue}
            onChange={(e) => onSelectStop(Math.round(parseFloat(e.target.value)))}
            className="w-full h-1.5 bg-[#DFD3BE] rounded-lg appearance-none cursor-pointer accent-[#9A3412] block"
          />
        </div>

        {/* Right: Quick Station Index, Speed, Loop & Guqin Audio */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowStopDrawer((v) => !v)}
            title="展开二十驿站直达目录"
            className={`px-2 py-1 text-xs font-medium rounded-md border flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 ${
              showStopDrawer
                ? 'bg-[#1C1917] text-[#F7F3EA] border-[#1C1917]'
                : 'bg-[#F7F3EA] text-[#44403C] border-[#D6CBB8] hover:bg-[#EFE8D8]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>驿站</span>
          </button>

          <div
            role="group"
            aria-label="推演倍速选择"
            className="flex items-center gap-0.5 bg-[#EFE8D8] p-0.5 rounded-md"
          >
            {[1, 2, 4].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onChangeSpeed(spd)}
                className={`px-1.5 py-1 text-[11px] font-mono tabular-nums rounded transition-colors whitespace-nowrap shrink-0 ${
                  playbackSpeed === spd
                    ? 'bg-[#1C1917] text-[#F7F3EA]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleLoop}
            aria-label="切换循环播放"
            title={isLooping ? '循环播放：开启' : '循环播放：关闭'}
            className={`p-1.5 rounded-md border transition-colors ${
              isLooping
                ? 'bg-[#1C1917] text-[#F7F3EA] border-[#1C1917]'
                : 'bg-[#F7F3EA] text-[#57534E] border-[#D6CBB8] hover:bg-[#EFE8D8]'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label="切换古琴雅音"
            title={isAudioEnabled ? '古琴雅音：开启' : '古琴雅音：静音'}
            className={`p-1.5 rounded-md border transition-colors ${
              isAudioEnabled
                ? 'bg-[#2E5A44] text-[#F7F3EA] border-[#2E5A44]'
                : 'bg-[#F7F3EA] text-[#57534E] border-[#D6CBB8] hover:bg-[#EFE8D8]'
            }`}
          >
            {isAudioEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
