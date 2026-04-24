import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface VisualizerState {
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  isMuted: boolean;
  isCompleted: boolean;
  selectedLang: string;    // BCP-47 e.g. 'en-US', 'hi-IN'

  setStepIndex: (index: number) => void;
  setTotalSteps: (total: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  setSpeed: (speed: number) => void;
  toggleMute: () => void;
  setLang: (lang: string) => void;
  reset: () => void;
}

export const useVisualizerStore = create<VisualizerState>()(
  persist(
    (set, get) => ({
      stepIndex: 0,
      totalSteps: 0,
      isPlaying: false,
      speed: 1,
      isMuted: false,
      isCompleted: false,
      selectedLang: 'en-US',

      setStepIndex: (index) =>
        set({ stepIndex: index, isCompleted: index >= get().totalSteps - 1 }),

      setTotalSteps: (total) =>
        set({ totalSteps: total, stepIndex: 0, isPlaying: false, isCompleted: false }),

      nextStep: () => {
        const { stepIndex, totalSteps } = get();
        if (stepIndex < totalSteps - 1) {
          set({ stepIndex: stepIndex + 1, isCompleted: stepIndex + 1 >= totalSteps - 1 });
        } else {
          set({ isPlaying: false, isCompleted: true });
        }
      },

      prevStep: () => {
        const { stepIndex } = get();
        if (stepIndex > 0) {
          set({ stepIndex: stepIndex - 1, isCompleted: false });
        }
      },

      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setSpeed: (speed) => set({ speed }),
      toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
      setLang: (lang) => set({ selectedLang: lang }),
      reset: () => set({ stepIndex: 0, isPlaying: false, isCompleted: false }),
    }),
    {
      name: 'dsa-visualizer-prefs',
      partialize: (s) => ({ isMuted: s.isMuted, speed: s.speed, selectedLang: s.selectedLang }),
    }
  )
);
