import type { DSATopic } from '../../../types/topic.types';
import { generateLinearSearchSteps } from '../../../utils/stepGenerators/linearSearchSteps';

export const linearSearchTopic: DSATopic = {
  id: 'linear-search',
  slug: 'linear-search',
  title: 'Linear Search',
  categorySlug: 'searching',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
  spaceComplexity: 'O(1)',
  customInputType: 'other',
  description: `
## What is Linear Search?

Linear Search (also called **Sequential Search**) is the simplest searching algorithm. It examines each element of the array one by one, from left to right, until it finds the target value or exhausts the entire array.

## How it works

1. Start at the first element (index 0)
2. Compare it with the target value
3. If they match — **return the index** (found!)
4. If not — move to the next element
5. If end is reached without a match — **return -1** (not found)

## When to use Linear Search

- The array is **unsorted** — Binary Search requires sorted input
- The array is **small** — overhead of sorting first isn't worth it
- You need to search a **linked list** or stream (no random access)
- You're searching by a complex custom condition (not just equality)

## Linear vs Binary Search

| Feature | Linear Search | Binary Search |
|---|---|---|
| Requires sorted input | No | Yes |
| Time complexity | O(n) | O(log n) |
| Works on linked lists | Yes | No |
| Implementation | Simple | Moderate |
  `,
  pseudocode: [
    'function linearSearch(A: list, target)',
    '  n = length(A)',
    '  for i = 0 to n-1',
    '    if A[i] == target',
    '      return i       // found at index i',
    '    end if',
    '  end for',
    '  return -1          // not found',
    'end function',
  ],
  visualizerType: 'array',
  steps: generateLinearSearchSteps([4, 2, 7, 1, 9, 3, 6, 5], 9),
  videos: [
    {
      videoId: 'C46QfTjVCNU',
      title: 'Linear Search Algorithm',
      channelName: 'CS Dojo',
      duration: '5:40',
      description: 'Easy introduction to Linear Search with examples.',
    },
    {
      videoId: 'vZWfKBdSgXI',
      title: 'Linear Search vs Binary Search',
      channelName: 'Back To Back SWE',
      duration: '9:15',
      description: 'Comparison of both search algorithms with tradeoffs.',
    },
  ],
  relatedProblems: ['two-sum', 'find-target-in-array'],
  prerequisites: ['arrays'],
  tags: ['searching', 'brute-force', 'sequential'],
  realWorldExamples: [
    {
      emoji: '🔍',
      title: 'Finding a Name in an Unsorted List',
      scenario: 'A teacher has a random stack of unmarked exam papers and needs to find a specific student\'s paper to grade first.',
      howItApplies: 'The teacher checks each paper one by one from top to bottom. This is Linear Search. Because the stack is unsorted (no alphabetical order), there is no shortcut — every paper before the target must be checked.',
    },
    {
      emoji: '📞',
      title: 'Caller ID on an Old Phone',
      scenario: 'An old phone receives a call and checks its contact list to display a name. Contacts are stored in the order they were added, not sorted alphabetically.',
      howItApplies: 'The phone scans contacts from entry 1 to the end until it finds a matching number. Unsorted storage means no binary search is possible — only linear scan works.',
    },
    {
      emoji: '🛒',
      title: 'Scanning Items at a Checkout',
      scenario: 'A store employee manually checks a small list of daily specials (5–6 items) to see if the item being scanned qualifies for a discount.',
      howItApplies: 'With only 5–6 items, sorting the list first and using binary search would be wasteful. Linear search on the small list is faster in practice because there is no setup cost — just scan through.',
    },
  ],
};
