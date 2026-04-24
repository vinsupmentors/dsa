import type { DSACategory, DSATopic } from '../types/topic.types';
import { bubbleSortTopic } from './topics/sorting/bubble-sort';
import { selectionSortTopic } from './topics/sorting/selection-sort';
import { insertionSortTopic } from './topics/sorting/insertion-sort';
import { linearSearchTopic } from './topics/searching/linear-search';
import { binarySearchTopic } from './topics/searching/binary-search';
import { stackTopic } from './topics/data-structures/stack';
import { queueTopic } from './topics/data-structures/queue';

export const categories: DSACategory[] = [
  {
    id: 'sorting',
    slug: 'sorting',
    title: 'Sorting Algorithms',
    icon: 'ArrowUpDown',
    color: 'indigo',
    description: 'Learn how to arrange elements in a specific order efficiently.',
    topics: [bubbleSortTopic, selectionSortTopic, insertionSortTopic],
  },
  {
    id: 'searching',
    slug: 'searching',
    title: 'Searching Algorithms',
    icon: 'Search',
    color: 'violet',
    description: 'Efficiently find elements within data structures.',
    topics: [linearSearchTopic, binarySearchTopic],
  },
  {
    id: 'data-structures',
    slug: 'data-structures',
    title: 'Data Structures',
    icon: 'Database',
    color: 'emerald',
    description: 'Fundamental structures for organizing and storing data.',
    topics: [stackTopic, queueTopic],
  },
  {
    id: 'trees',
    slug: 'trees',
    title: 'Trees',
    icon: 'GitBranch',
    color: 'amber',
    description: 'Hierarchical data structures with parent-child relationships.',
    topics: [],
  },
  {
    id: 'graphs',
    slug: 'graphs',
    title: 'Graphs',
    icon: 'Network',
    color: 'rose',
    description: 'Nodes connected by edges — model real-world networks.',
    topics: [],
  },
  {
    id: 'dynamic-programming',
    slug: 'dynamic-programming',
    title: 'Dynamic Programming',
    icon: 'Layers',
    color: 'cyan',
    description: 'Solve complex problems by breaking them into overlapping subproblems.',
    topics: [],
  },
];

export function getAllTopics(): DSATopic[] {
  return categories.flatMap((c) => c.topics);
}

export function getTopicBySlug(slug: string): DSATopic | undefined {
  return getAllTopics().find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): DSACategory | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTopicsByCategory(categorySlug: string): DSATopic[] {
  return getCategoryBySlug(categorySlug)?.topics ?? [];
}
