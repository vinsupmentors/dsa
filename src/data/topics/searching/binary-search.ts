import type { DSATopic } from '../../../types/topic.types';
import { generateBinarySearchSteps } from '../../../utils/stepGenerators/binarySearchSteps';

export const binarySearchTopic: DSATopic = {
  id: 'binary-search',
  slug: 'binary-search',
  title: 'Binary Search',
  categorySlug: 'searching',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
  spaceComplexity: 'O(1)',
  customInputType: 'binary-search',
  description: `
## What is Binary Search?

Binary Search is an efficient algorithm for finding a target value within a **sorted** array. Instead of checking every element one by one, it repeatedly divides the search space in half.

## How it works

1. Start with the full sorted array (left = 0, right = n-1)
2. Find the middle element: mid = ⌊(left + right) / 2⌋
3. If arr[mid] == target → **Found!**
4. If arr[mid] < target → target is in the right half → left = mid + 1
5. If arr[mid] > target → target is in the left half → right = mid - 1
6. Repeat until left > right (not found)

## Why it's fast

Each comparison eliminates **half** of the remaining elements. For an array of 1 billion elements, Binary Search needs at most **30 comparisons** (log₂ 1,000,000,000 ≈ 30).

## Requirements

The array **must be sorted**. Binary Search does not work on unsorted arrays.
  `,
  pseudocode: [
    'procedure binarySearch(A, target):',
    '  left = 0, right = n - 1',
    '  while left <= right:',
    '    mid = ⌊(left + right) / 2⌋',
    '    if A[mid] == target: return mid',
    '    else if A[mid] < target:',
    '      left = mid + 1',
    '    else:',
    '      right = mid - 1',
    '  return -1  // not found',
  ],
  visualizerType: 'array',
  steps: generateBinarySearchSteps([2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91], 23),
  realWorldExamples: [
    {
      emoji: '📖',
      title: 'Finding a Word in a Dictionary',
      scenario:
        'You want to find the word "Mango" in a physical dictionary. You open it in the middle — you land on "N". Since M comes before N, you flip to the left half. You keep halving until you find the M section, then the exact word.',
      howItApplies:
        'The dictionary is a sorted array of words. Every time you open to the middle page, that\'s computing "mid". Flipping left or right is updating the "left" or "right" pointer. You never read the entire dictionary — you eliminate half on each flip.',
    },
    {
      emoji: '🎮',
      title: '"Higher or Lower" Number Guessing Game',
      scenario:
        'You think of a number between 1 and 100. Your friend guesses 50 — you say "lower." They guess 25 — "higher." They guess 37 — "correct!" Your friend found it in 3 guesses instead of potentially 100.',
      howItApplies:
        'This is exactly Binary Search. The search range [1–100] is the array. Each guess is computing "mid". "Higher" moves the left pointer, "lower" moves the right pointer. Binary Search always wins this game in at most log₂(100) ≈ 7 guesses.',
    },
    {
      emoji: '🏥',
      title: 'Finding a Patient File in a Hospital',
      scenario:
        'A hospital has 10,000 patient files sorted by ID. A nurse needs file #7,431. Instead of scanning from file 1, she opens to file 5,000. Too low — she jumps to 7,500. Slightly too high — she checks 7,250. She narrows in within a few steps.',
      howItApplies:
        'Linear search would take up to 10,000 steps. Binary Search takes at most 14 (log₂ 10,000 ≈ 14). The sorted filing system is the sorted array — Binary Search only works because the files are in order.',
    },
  ],
  videos: [
    {
      videoId: 'D5SrAga1pno',
      title: 'Binary Search Algorithm',
      channelName: 'CS Dojo',
      duration: '15:12',
      description: 'Clear explanation with visual examples and coding.',
    },
    {
      videoId: 'P3YID7liBug',
      title: 'Binary Search in 4 Minutes',
      channelName: 'Michael Sambol',
      duration: '4:14',
      description: 'Quick animated overview of Binary Search.',
    },
  ],
  relatedProblems: ['binary-search', 'search-insert-position'],
  prerequisites: [],
  tags: ['searching', 'divide-and-conquer', 'sorted-array'],
};
