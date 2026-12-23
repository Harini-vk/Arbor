
import {
  useState,
  useEffect,
  useCallback,
} from "react";

import type {
  AnimationFrame,
} from "../utils/animationUtils";

const BASE_DELAY = 700;

export function useAnimation() {
  const [frames, setFrames] =
    useState<AnimationFrame[]>([]);

  const [currentStep, setCurrentStep] =
    useState(0);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [speed, setSpeed] =
    useState(1);

  const totalSteps = Math.max(
    0,
    frames.length - 1
  );

  const currentFrame =
    frames[currentStep] ?? null;

  const hasAnimation = frames.length > 0;

  const isFinished =
    hasAnimation && currentStep >= totalSteps;

  // Automatic playback
  useEffect(() => {
    if (
      !isPlaying ||
      frames.length === 0 ||
      currentStep >= totalSteps
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrentStep(currentStep + 1);

      if (currentStep + 1 >= totalSteps) {
        setIsPlaying(false);
      }
    }, BASE_DELAY / speed);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    isPlaying,
    currentStep,
    totalSteps,
    speed,
    frames.length,
  ]);

  // Load a new animation
  const load = useCallback(
    (
      newFrames: AnimationFrame[],
      autoPlay = true
    ) => {
      setFrames(newFrames);
      setCurrentStep(0);

      setIsPlaying(
        autoPlay && newFrames.length > 1
      );
    },
    []
  );

  // Start or resume playback
  const play = useCallback(() => {
    if (frames.length <= 1) return;

    if (currentStep >= totalSteps) {
      setCurrentStep(0);
    }

    setIsPlaying(true);
  }, [
    frames.length,
    currentStep,
    totalSteps,
  ]);

  // Pause playback
  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Toggle play and pause
  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  // Move forward by one frame
  const next = useCallback(() => {
    setIsPlaying(false);

    setCurrentStep((previous) =>
      Math.min(previous + 1, totalSteps)
    );
  }, [totalSteps]);

  // Move backward by one frame
  const previous = useCallback(() => {
    setIsPlaying(false);

    setCurrentStep((previous) =>
      Math.max(previous - 1, 0)
    );
  }, []);

  // Return to the beginning
  const restart = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  // Jump directly to a frame
  const seek = useCallback(
    (step: number) => {
      if (!Number.isFinite(step)) return;

      setIsPlaying(false);

      setCurrentStep(
        Math.max(
          0,
          Math.min(Math.round(step), totalSteps)
        )
      );
    },
    [totalSteps]
  );

  // Skip to the final result
  const finish = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(totalSteps);
  }, [totalSteps]);

  // Change playback speed
  const changeSpeed = useCallback(
    (newSpeed: number) => {
      if (
        Number.isFinite(newSpeed) &&
        newSpeed > 0
      ) {
        setSpeed(newSpeed);
      }
    },
    []
  );

  // Remove the current animation
  const reset = useCallback(() => {
    setIsPlaying(false);
    setFrames([]);
    setCurrentStep(0);
  }, []);

  return {
    frames,
    currentFrame,
    currentStep,
    totalSteps,
    isPlaying,
    isFinished,
    hasAnimation,
    speed,

    load,
    play,
    pause,
    togglePlay,
    next,
    previous,
    restart,
    seek,
    finish,
    changeSpeed,
    reset,
  };
}
