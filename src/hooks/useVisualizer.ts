import { useEffect } from 'react';
import { useVisualizerStore } from '../store/visualizer.store';

export function useVisualizer(totalSteps: number) {
  const {
    stepIndex,
    isPlaying,
    speed,
    isCompleted,
    setTotalSteps,
    nextStep,
    prevStep,
    togglePlay,
    setIsPlaying,
    setSpeed,
    reset,
  } = useVisualizerStore();

  // Sync total steps whenever topic/custom input changes
  useEffect(() => {
    setTotalSteps(totalSteps);
  }, [totalSteps, setTotalSteps]);

  // Auto-play is handled by VisualizerShell so it can wait for narration.
  // Only stop playing when completed.
  useEffect(() => {
    if (isCompleted) setIsPlaying(false);
  }, [isCompleted, setIsPlaying]);

  return {
    stepIndex,
    totalSteps,
    isPlaying,
    isCompleted,
    speed,
    next: nextStep,
    prev: prevStep,
    togglePlay,
    setIsPlaying,
    setSpeed,
    reset,
  };
}
