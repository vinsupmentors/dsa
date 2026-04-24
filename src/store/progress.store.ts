import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  completedTopics: string[];   // topic slugs
  solvedProblems: string[];    // problem ids

  markTopicCompleted: (slug: string) => void;
  markProblemSolved: (id: string) => void;
  isTopicCompleted: (slug: string) => boolean;
  isProblemSolved: (id: string) => boolean;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completedTopics: [],
      solvedProblems: [],

      markTopicCompleted: (slug) =>
        set((s) => ({
          completedTopics: s.completedTopics.includes(slug)
            ? s.completedTopics
            : [...s.completedTopics, slug],
        })),

      markProblemSolved: (id) =>
        set((s) => ({
          solvedProblems: s.solvedProblems.includes(id)
            ? s.solvedProblems
            : [...s.solvedProblems, id],
        })),

      isTopicCompleted: (slug) => get().completedTopics.includes(slug),
      isProblemSolved: (id) => get().solvedProblems.includes(id),
    }),
    { name: 'dsa-portal-progress' }
  )
);
