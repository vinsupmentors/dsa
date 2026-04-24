import type { DSATopic } from '../../../types/topic.types';
import { generateSelectionSortSteps } from '../../../utils/stepGenerators/selectionSortSteps';

export const selectionSortTopic: DSATopic = {
  id: 'selection-sort',
  slug: 'selection-sort',
  title: 'Selection Sort',
  categorySlug: 'sorting',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
  spaceComplexity: 'O(1)',
  customInputType: 'selection-sort',
  description: `
## What is Selection Sort?

Selection Sort is a simple comparison-based sorting algorithm. It divides the array into two parts: a **sorted portion** on the left and an **unsorted portion** on the right.

In each pass, it finds the **minimum element** from the unsorted portion and swaps it with the first unsorted element, effectively growing the sorted region by one.

## How it works

1. Start with the entire array as unsorted
2. Find the minimum element in the unsorted portion
3. Swap it with the first unsorted element
4. Move the sorted boundary one step right
5. Repeat until the entire array is sorted

## Comparison with Bubble Sort

| Feature | Bubble Sort | Selection Sort |
|---|---|---|
| Swaps | O(n²) worst case | At most O(n) swaps |
| Comparisons | O(n²) | O(n²) always |
| Stable | Yes | No |

Selection Sort makes **fewer swaps** than Bubble Sort, which matters when writes are expensive (e.g., flash memory).

## When to use it

- When **memory writes are expensive** — Selection Sort always makes at most n−1 swaps
- **Small arrays** where simplicity matters more than efficiency
- When you need a simple in-place sort and stability is not required
  `,
  pseudocode: [
    'procedure selectionSort(A: list)',
    '  n = length(A)',
    '  for i = 0 to n-2',
    '    minIndex = i',
    '    for j = i+1 to n-1',
    '      if A[j] < A[minIndex]',
    '        minIndex = j',
    '      end if',
    '    end for',
    '    swap A[i] and A[minIndex]',
    '  end for',
    'end procedure',
  ],
  visualizerType: 'array',
  steps: generateSelectionSortSteps([64, 25, 12, 22, 11]),
  videos: [
    {
      videoId: 'g-PGLbMth_g',
      title: 'Selection Sort Algorithm',
      channelName: 'CS Dojo',
      duration: '6:30',
      description: 'Clear walkthrough of Selection Sort with step-by-step examples.',
    },
    {
      videoId: 'xWBP4lzkoyM',
      title: 'Selection Sort - Algorithm Design and Analysis',
      channelName: 'Back To Back SWE',
      duration: '10:24',
      description: 'In-depth analysis of Selection Sort algorithm.',
    },
  ],
  relatedProblems: ['sort-an-array'],
  prerequisites: ['arrays'],
  tags: ['sorting', 'in-place', 'comparison-based'],
  realWorldExamples: [
    {
      emoji: '🃏',
      title: 'Sorting Playing Cards by Value',
      scenario: 'You are dealt 7 random playing cards. You want to arrange them from lowest to highest value to play a card game.',
      howItApplies: 'Selection Sort mirrors how most people sort cards manually: scan all cards, pick the lowest one, place it at the leftmost position, then repeat for the rest. You make exactly one placement per "pass" through the remaining cards.',
    },
    {
      emoji: '🏅',
      title: 'Award Ceremony Lineup',
      scenario: 'A sports tournament has 10 athletes with different scores. You need to line them up from lowest to highest score for the award ceremony.',
      howItApplies: 'An organizer goes through all remaining athletes, finds the one with the lowest score, brings them to the front of the unordered group, then repeats. This is Selection Sort — each pass selects the minimum and places it correctly.',
    },
    {
      emoji: '💾',
      title: 'Writing to Flash Memory',
      scenario: 'A firmware update system needs to sort configuration entries stored in flash memory, where write operations are slow and wear out the hardware.',
      howItApplies: 'Selection Sort is ideal here because it minimizes write operations. With n items, it performs at most n−1 swaps — far fewer than Bubble Sort. When writes are costly, reducing them matters more than reducing comparisons.',
    },
  ],
};
