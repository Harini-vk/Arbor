
import {
  Activity,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  FastForward,
  RotateCcw,
} from "lucide-react";

import type { useAnimation } from "../hooks/useAnimation";

interface AnimationControlsProps {
  animation: ReturnType<typeof useAnimation>;
}

const speeds = [0.25, 0.5, 1, 1.5, 2, 4];

const legend = [
  { label: "Comparing", color: "bg-amber-400" },
  { label: "Visited", color: "bg-blue-400" },
  { label: "Found / Inserted", color: "bg-green-400" },
  { label: "Deleting", color: "bg-red-400" },
  { label: "Replacing", color: "bg-purple-400" },
];

export default function AnimationControls({
  animation,
}: AnimationControlsProps) {
  const {
    currentFrame,
    currentStep,
    totalSteps,
    isPlaying,
    isFinished,
    hasAnimation,
    speed,
    togglePlay,
    previous,
    next,
    restart,
    finish,
    seek,
    changeSpeed,
  } = animation;

  if (!hasAnimation) return null;

  const progress =
    totalSteps > 0
      ? (currentStep / totalSteps) * 100
      : 0;

  const buttonStyle =
    "flex items-center justify-center " +
    "w-9 h-9 rounded-lg border border-slate-700 " +
    "bg-slate-800 text-slate-300 " +
    "hover:bg-slate-700 hover:text-white " +
    "transition-colors disabled:opacity-30 " +
    "disabled:cursor-not-allowed";

  return (
    <div className="border-b border-slate-800 p-4 space-y-4">

      {/* Heading */}
      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">
          <Activity
            size={18}
            className="text-emerald-400"
          />

          <h3 className="text-sm font-semibold">
            Algorithm Playback
          </h3>
        </div>

        <span className="text-xs font-mono text-slate-400">
          Step {currentStep} / {totalSteps}
        </span>

      </div>

      {/* Timeline */}
      <div className="space-y-1">

        <input
          type="range"
          min={0}
          max={totalSteps}
          step={1}
          value={currentStep}
          disabled={totalSteps === 0}
          aria-label="Animation timeline"
          onChange={(e) =>
            seek(Number(e.target.value))
          }
          className="w-full h-2 rounded-full appearance-none cursor-pointer accent-emerald-400"
          style={{
            background: `linear-gradient(
              to right,
              #10b981 ${progress}%,
              #334155 ${progress}%
            )`,
          }}
        />

        <div className="flex justify-between text-[10px] text-slate-500">
          <span>Start</span>
          <span>{Math.round(progress)}%</span>
          <span>End</span>
        </div>

      </div>

      {/* Playback buttons */}
      <div className="flex flex-wrap items-center gap-2">

        <button
          type="button"
          title="Restart"
          aria-label="Restart animation"
          onClick={restart}
          className={buttonStyle}
        >
          <RotateCcw size={16} />
        </button>

        <button
          type="button"
          title="Previous step"
          aria-label="Previous step"
          disabled={currentStep === 0}
          onClick={previous}
          className={buttonStyle}
        >
          <SkipBack size={16} />
        </button>

        <button
          type="button"
          onClick={togglePlay}
          disabled={totalSteps === 0}
          aria-label={
            isPlaying ? "Pause" : "Play"
          }
          className="flex items-center justify-center gap-2 h-9 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors disabled:opacity-40"
        >

          {isPlaying ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}

          {isPlaying
            ? "Pause"
            : isFinished
            ? "Replay"
            : "Play"}

        </button>

        <button
          type="button"
          title="Next step"
          aria-label="Next step"
          disabled={isFinished}
          onClick={next}
          className={buttonStyle}
        >
          <SkipForward size={16} />
        </button>

        <button
          type="button"
          title="Skip to end"
          aria-label="Skip to end"
          disabled={isFinished}
          onClick={finish}
          className={buttonStyle}
        >
          <FastForward size={16} />
        </button>

        {/* Speed selector */}
        <div className="ml-auto flex items-center gap-2">

          <label
            htmlFor="animation-speed"
            className="text-xs text-slate-500"
          >
            Speed
          </label>

          <select
            id="animation-speed"
            value={speed}
            onChange={(e) =>
              changeSpeed(Number(e.target.value))
            }
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 outline-none focus:border-emerald-500"
          >
            {speeds.map((item) => (
              <option key={item} value={item}>
                {item}x
              </option>
            ))}
          </select>

        </div>

      </div>

      {/* Current action */}
      <div
        aria-live="polite"
        className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-2"
      >

        <div className="flex items-center justify-between">

          <span className="text-[10px] font-semibold tracking-widest text-slate-500">
            CURRENT ACTION
          </span>

          <span
            className={`text-[10px] ${
              isFinished
                ? "text-emerald-400"
                : isPlaying
                ? "text-amber-400"
                : "text-slate-400"
            }`}
          >
            {isFinished
              ? "Completed"
              : isPlaying
              ? "Playing"
              : "Paused"}
          </span>

        </div>

        <p className="text-sm text-slate-200 leading-relaxed">
          {currentFrame?.description ??
            "Ready to begin."}
        </p>

      </div>

      {/* Colour legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">

        {legend.map(({ label, color }) => (
          <div
            key={label}
            className="flex items-center gap-2"
          >
            <span
              className={`w-2 h-2 rounded-full ${color}`}
            />

            <span className="text-[11px] text-slate-400">
              {label}
            </span>
          </div>
        ))}

      </div>

    </div>
  );
}
