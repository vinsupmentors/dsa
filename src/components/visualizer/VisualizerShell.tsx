import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { DSATopic, VisualizerFrame } from '../../types/topic.types';
import { useVisualizer } from '../../hooks/useVisualizer';
import { useNarration } from '../../hooks/useNarration';
import { useVisualizerStore } from '../../store/visualizer.store';
import { VisualizerControls } from './VisualizerControls';
import { StepExplanation } from './StepExplanation';
import { CustomInputPanel } from './CustomInputPanel';
import { ArrayRenderer } from './renderers/ArrayRenderer';
import { StackRenderer } from './renderers/StackRenderer';
import { QueueRenderer } from './renderers/QueueRenderer';

const BASE_INTERVAL_MS = 1500; // used only when audio is OFF

interface Props {
  topic: DSATopic;
}

export function VisualizerShell({ topic }: Props) {
  const [customSteps, setCustomSteps] = useState<VisualizerFrame[] | null>(null);
  const activeSteps = customSteps ?? topic.steps;

  const { stepIndex, isPlaying, isCompleted, speed, next, prev, reset } =
    useVisualizer(activeSteps.length);
  const { isMuted, selectedLang } = useVisualizerStore();

  const currentFrame = activeSteps[stepIndex];

  // ── Auto-play: timed mode (audio OFF) ──────────────────────────
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // ── Auto-play: narration-driven mode (audio ON) ────────────────
  // onNarrationEnd is called by useNarration when the utterance finishes.
  // We only advance here when isPlaying && !isMuted.
  const isPlayingRef = useRef(isPlaying);
  const isMutedRef = useRef(isMuted);
  const isCompletedRef = useRef(isCompleted);
  isPlayingRef.current = isPlaying;
  isMutedRef.current = isMuted;
  isCompletedRef.current = isCompleted;

  const handleNarrationEnd = useCallback(() => {
    // Small natural pause after speech before advancing
    if (isPlayingRef.current && !isMutedRef.current && !isCompletedRef.current) {
      timerRef.current = setTimeout(() => {
        next();
      }, 400);
    }
  }, [next]);

  // Hook narration — passes onEnd only when audio auto-play should drive steps
  useNarration(
    currentFrame?.narrationText ?? '',
    !isMuted,
    speed,
    selectedLang,
    handleNarrationEnd
  );

  // ── Timed auto-play when audio is OFF ──────────────────────────
  useEffect(() => {
    clearTimer();
    if (isPlaying && isMuted && !isCompleted) {
      timerRef.current = setTimeout(() => {
        next();
      }, BASE_INTERVAL_MS / speed);
    }
    return clearTimer;
  }, [isPlaying, isMuted, isCompleted, speed, stepIndex, next]);

  // Cleanup on unmount
  useEffect(() => () => clearTimer(), []);

  const handleCustomGenerate = (frames: VisualizerFrame[]) => {
    setCustomSteps(frames);
    reset();
  };

  const handleResetToDefault = () => {
    setCustomSteps(null);
    reset();
  };

  if (!currentFrame) return null;

  return (
    <div className="space-y-4">
      {/* Custom input panel */}
      {topic.customInputType && topic.customInputType !== 'other' && (
        <CustomInputPanel
          algoType={topic.customInputType}
          onGenerate={handleCustomGenerate}
          onReset={handleResetToDefault}
          isCustomActive={!!customSteps}
        />
      )}

      {/* Renderer canvas */}
      <motion.div
        className="bg-slate-900 rounded-2xl border border-slate-700 min-h-64 flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {topic.visualizerType === 'array' && currentFrame.arrayState && (
          <ArrayRenderer state={currentFrame.arrayState} />
        )}
        {topic.visualizerType === 'stack' && currentFrame.stackState && (
          <StackRenderer state={currentFrame.stackState} />
        )}
        {topic.visualizerType === 'queue' && currentFrame.queueState && (
          <QueueRenderer state={currentFrame.queueState} />
        )}
        {!['array', 'stack', 'queue'].includes(topic.visualizerType) && (
          <div className="text-slate-500 text-sm">
            Visualizer for{' '}
            <span className="text-slate-400 font-mono">{topic.visualizerType}</span> coming soon...
          </div>
        )}
      </motion.div>

      {/* Controls */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <VisualizerControls
          totalSteps={activeSteps.length}
          onNext={next}
          onPrev={prev}
          onReset={reset}
        />
      </div>

      {/* Explanation + Pseudocode */}
      <StepExplanation frame={currentFrame} pseudocode={topic.pseudocode} />
    </div>
  );
}
