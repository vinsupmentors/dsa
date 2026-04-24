import type { DSATopic } from '../../../types/topic.types';
import { generateBubbleSortSteps } from '../../../utils/stepGenerators/bubbleSortSteps';

export const bubbleSortTopic: DSATopic = {
  id: 'bubble-sort',
  slug: 'bubble-sort',
  title: 'Bubble Sort',
  categorySlug: 'sorting',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
  spaceComplexity: 'O(1)',
  customInputType: 'bubble-sort',
  description: `
## What is Bubble Sort?

Bubble Sort is one of the simplest sorting algorithms. It works by **repeatedly comparing adjacent elements** and swapping them if they are in the wrong order. This process is repeated until the entire array is sorted.

The name "Bubble Sort" comes from the way smaller elements gradually "bubble up" to the beginning of the list while larger elements "sink" to the end, similar to air bubbles rising in water.

## How it works

1. Start from the first element
2. Compare it with the next element
3. If the current element is greater, swap them
4. Move to the next pair and repeat
5. After each full pass, the largest unsorted element is in its correct position
6. Repeat until no swaps are needed

## When to use it

Bubble Sort is **not practical** for large datasets due to its O(n²) complexity. However, it is:
- Easy to understand and implement
- Good for **nearly-sorted arrays** (achieves O(n) with early termination)
- Useful for **educational purposes** to understand sorting fundamentals
  `,
  pseudocode: [
    'procedure bubbleSort(A: list)',
    '  for i = 0 to n-2',
    '    for j = 0 to n-i-2',
    '      if A[j] > A[j+1]',
    '        swap A[j] and A[j+1]',
    '      end if',
    '    end for',
    '  end for',
    'end procedure',
  ],
  visualizerType: 'array',
  steps: generateBubbleSortSteps([64, 34, 25, 12, 22, 11, 90]),
  realWorldExamples: [
    {
      emoji: '🏫',
      title: 'Arranging Students by Height',
      scenario:
        'A teacher needs to arrange 30 students in a single-file line from shortest to tallest for the school photo. She walks down the line, and whenever two adjacent students are out of order, she asks them to swap places. She repeats this until no swaps happen.',
      howItApplies:
        'Each student is an array element. Each "walk down the line" is one Bubble Sort pass. After every pass, the tallest remaining student has moved to the back — just like the largest element bubbles to the end of the array.',
    },
    {
      emoji: '🃏',
      title: 'Sorting Playing Cards in Hand',
      scenario:
        'You pick up a hand of cards dealt randomly. You scan from left to right, and whenever a card is larger than the one next to it, you swap them. You keep scanning until the cards are in order.',
      howItApplies:
        'This is Bubble Sort in everyday life. Each scan is a pass, each swap moves a larger card rightward. Small cards gradually move to the left — they "bubble up."',
    },
    {
      emoji: '📦',
      title: 'Warehouse Parcel Sorting',
      scenario:
        'A warehouse worker sorts parcels on a conveyor belt by weight. Whenever two adjacent parcels are out of order, they swap them. Heavier parcels gradually shift to one end.',
      howItApplies:
        'The conveyor belt is the array, parcels are elements, and each comparison-and-swap is one step of Bubble Sort. The heaviest parcel "sinks" to the correct end after each pass.',
    },
  ],
  videos: [
    {
      videoId: 'xli_FcJjvQA',
      title: 'Bubble Sort Algorithm',
      channelName: 'CS Dojo',
      duration: '10:22',
      description: 'Step-by-step visual explanation of Bubble Sort with code.',
    },
    {
      videoId: 'nmhjrI-aW5o',
      title: 'Bubble Sort in 4 Minutes',
      channelName: 'Michael Sambol',
      duration: '4:12',
      description: 'Concise animated walkthrough of Bubble Sort.',
    },
    {
      videoId: 'Jdtq5uKz-w4',
      title: 'Bubble Sort - Sorting Algorithm',
      channelName: 'mycodeschool',
      duration: '8:11',
      description: 'Detailed breakdown with complexity analysis.',
    },
  ],
  relatedProblems: ['sort-an-array', 'sort-colors'],
  prerequisites: [],
  tags: ['sorting', 'comparison', 'in-place', 'stable'],
};
