import type { DSATopic } from '../../../types/topic.types';
import { generateInsertionSortSteps } from '../../../utils/stepGenerators/insertionSortSteps';

export const insertionSortTopic: DSATopic = {
  id: 'insertion-sort',
  slug: 'insertion-sort',
  title: 'Insertion Sort',
  categorySlug: 'sorting',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
  spaceComplexity: 'O(1)',
  customInputType: 'insertion-sort',
  description: `
## What is Insertion Sort?

Insertion Sort builds the final sorted array **one element at a time**. It picks each element and inserts it into its correct position within the already-sorted portion, shifting larger elements to the right to make room.

## How it works

1. Start with the first element as a trivially sorted portion
2. Pick the next element as the "key"
3. Compare the key with sorted elements from right to left
4. Shift elements that are greater than the key one position right
5. Insert the key in the gap
6. Repeat from step 2 until all elements are placed

## Why it's special

- **Best case O(n)** — if the input is nearly sorted, very few shifts are needed
- **Online algorithm** — can sort a list as it receives items, one at a time
- **Stable** — equal elements maintain their original relative order
- **In-place** — no extra memory needed

## Practical performance

For **small arrays (n < 20)**, Insertion Sort often outperforms O(n log n) algorithms like Merge Sort due to lower constant factors and no recursion overhead. This is why libraries like TimSort use Insertion Sort for small runs.
  `,
  pseudocode: [
    'procedure insertionSort(A: list)',
    '  n = length(A)',
    '  for i = 1 to n-1',
    '    key = A[i]',
    '    j = i - 1',
    '    while j >= 0 and A[j] > key',
    '      A[j+1] = A[j]',
    '      j = j - 1',
    '    end while',
    '    A[j+1] = key',
    '  end for',
    'end procedure',
  ],
  visualizerType: 'array',
  steps: generateInsertionSortSteps([12, 11, 13, 5, 6]),
  videos: [
    {
      videoId: 'JU767SDMDvA',
      title: 'Insertion Sort Algorithm',
      channelName: 'CS Dojo',
      duration: '7:12',
      description: 'Clear and intuitive explanation of Insertion Sort with visuals.',
    },
    {
      videoId: 'By_5-RRqVeE',
      title: 'Insertion Sort in 3 Minutes',
      channelName: 'Michael Sambol',
      duration: '3:03',
      description: 'Concise visual walkthrough of Insertion Sort.',
    },
  ],
  relatedProblems: ['sort-an-array'],
  prerequisites: ['arrays'],
  tags: ['sorting', 'in-place', 'stable', 'online'],
  realWorldExamples: [
    {
      emoji: '🃏',
      title: 'Sorting a Hand of Cards',
      scenario: 'You are picking up playing cards one by one from the table. As each card arrives, you slip it into its correct position among the cards already in your hand.',
      howItApplies: 'This is exactly Insertion Sort. Each new card is the "key". You scan from right to left in your hand, shift cards larger than the key to make room, and insert the new card. Your hand stays sorted after every pick.',
    },
    {
      emoji: '📚',
      title: 'Shelving Library Books',
      scenario: 'A librarian receives returned books one at a time and immediately places each one in its correct alphabetical position on the shelf.',
      howItApplies: 'The shelved books form the sorted portion. Each returned book is scanned against those already shelved and inserted where it belongs. Online algorithm: the shelf is always sorted, even before all books are returned.',
    },
    {
      emoji: '🧾',
      title: 'Timestamped Log Processing',
      scenario: 'A server logging system receives log entries that arrive nearly in order — most entries have the correct timestamp, but occasionally one is slightly out of order.',
      howItApplies: 'Insertion Sort achieves O(n) on nearly-sorted data. Each out-of-order entry requires only a few shifts to find its place. This is why real-world streaming systems use Insertion Sort for nearly-sorted windows of data.',
    },
  ],
};
