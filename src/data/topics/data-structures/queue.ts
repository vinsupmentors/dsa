import type { DSATopic } from '../../../types/topic.types';

export const queueTopic: DSATopic = {
  id: 'queue',
  slug: 'queue',
  title: 'Queue',
  categorySlug: 'data-structures',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
  spaceComplexity: 'O(n)',
  customInputType: 'other',
  description: `
## What is a Queue?

A Queue is a linear data structure that follows the **First In, First Out (FIFO)** principle. The first element added is the first one to be removed — just like a queue of people waiting in line!

## Core Operations

| Operation | Description | Time |
|---|---|---|
| **enqueue(x)** | Add element x to the rear | O(1) |
| **dequeue()** | Remove and return the front element | O(1) |
| **front()** | View the front element without removing | O(1) |
| **isEmpty()** | Check if the queue is empty | O(1) |

## Queue vs Stack

| Feature | Queue (FIFO) | Stack (LIFO) |
|---|---|---|
| Add at | Rear | Top |
| Remove from | Front | Top |
| Access | Front element | Top element |
| Real-world | Waiting line | Plate stack |

## Types of Queues

- **Simple Queue** — basic FIFO
- **Circular Queue** — rear wraps around to the front (efficient memory use)
- **Priority Queue** — elements dequeue in priority order
- **Deque (Double-ended Queue)** — insert/remove from both ends
  `,
  pseudocode: [
    'Queue uses a dynamic array or linked list',
    '',
    'enqueue(x):',
    '  append x to rear of queue',
    '',
    'dequeue():',
    '  if queue is empty: error',
    '  remove and return front element',
    '',
    'front():',
    '  if queue is empty: error',
    '  return front element (no removal)',
  ],
  visualizerType: 'queue',
  steps: [
    {
      stepIndex: 0,
      title: 'Empty Queue',
      explanation: 'We start with an empty queue. A queue grows from the rear and shrinks from the front — First In, First Out.',
      narrationText: 'Here is an empty queue. Elements enter from the rear and leave from the front.',
      codeHighlightLines: [1],
      queueState: { items: [], operation: null },
    },
    {
      stepIndex: 1,
      title: 'Enqueue(10)',
      explanation: 'We enqueue 10. It is added to the rear of the queue. Since the queue was empty, 10 is both the front and rear.',
      narrationText: 'Enqueueing 10. It becomes both the front and rear of the queue.',
      codeHighlightLines: [3, 4],
      queueState: { items: [{ value: 10, state: 'current' }], operation: 'enqueue', operationValue: 10 },
    },
    {
      stepIndex: 2,
      title: 'Enqueue(20)',
      explanation: 'Enqueueing 20. It is added to the rear, behind 10. Queue is now [10, 20] — front is 10, rear is 20.',
      narrationText: 'Enqueueing 20. It is added to the rear of the queue.',
      codeHighlightLines: [3, 4],
      queueState: { items: [{ value: 10, state: 'default' }, { value: 20, state: 'current' }], operation: 'enqueue', operationValue: 20 },
    },
    {
      stepIndex: 3,
      title: 'Enqueue(30)',
      explanation: 'Enqueueing 30. Queue is now [10, 20, 30]. 10 remains at the front. Each new element joins at the rear.',
      narrationText: 'Enqueueing 30. Queue now has three elements.',
      codeHighlightLines: [3, 4],
      queueState: { items: [{ value: 10, state: 'default' }, { value: 20, state: 'default' }, { value: 30, state: 'current' }], operation: 'enqueue', operationValue: 30 },
    },
    {
      stepIndex: 4,
      title: 'Enqueue(40)',
      explanation: 'Enqueueing 40. Queue is now [10, 20, 30, 40]. Four elements in FIFO order — whoever arrived first leaves first.',
      narrationText: 'Enqueueing 40. Queue now has four elements.',
      codeHighlightLines: [3, 4],
      queueState: { items: [{ value: 10, state: 'default' }, { value: 20, state: 'default' }, { value: 30, state: 'default' }, { value: 40, state: 'current' }], operation: 'enqueue', operationValue: 40 },
    },
    {
      stepIndex: 5,
      title: 'Front() — Peek at Front',
      explanation: 'Calling front() returns 10 without removing it. The front element is always the one that has been waiting the longest.',
      narrationText: 'Peeking at the front. It is 10, which entered first.',
      codeHighlightLines: [10, 11],
      queueState: { items: [{ value: 10, state: 'compare' }, { value: 20, state: 'default' }, { value: 30, state: 'default' }, { value: 40, state: 'default' }], operation: null },
    },
    {
      stepIndex: 6,
      title: 'Dequeue() → Returns 10',
      explanation: 'Dequeuing removes the front element (10). It was first in, so it is first out. Queue is now [20, 30, 40]. 20 becomes the new front.',
      narrationText: 'Dequeuing. 10 was first in, so it leaves first. Queue is now 20, 30, 40.',
      codeHighlightLines: [6, 7, 8],
      queueState: { items: [{ value: 20, state: 'default' }, { value: 30, state: 'default' }, { value: 40, state: 'default' }], operation: 'dequeue', operationValue: 10 },
    },
    {
      stepIndex: 7,
      title: 'Dequeue() → Returns 20',
      explanation: 'Dequeuing again removes 20, which arrived second. Queue is now [30, 40]. FIFO order is strictly maintained.',
      narrationText: 'Dequeuing again. 20 leaves. Queue is now 30 and 40.',
      codeHighlightLines: [6, 7, 8],
      queueState: { items: [{ value: 30, state: 'default' }, { value: 40, state: 'default' }], operation: 'dequeue', operationValue: 20 },
    },
    {
      stepIndex: 8,
      title: 'Enqueue(50)',
      explanation: 'Enqueueing 50 while dequeue is ongoing. Queue is now [30, 40, 50]. New elements always join at the rear regardless of current queue state.',
      narrationText: 'Enqueueing 50 to the rear. Queue is now 30, 40, 50.',
      codeHighlightLines: [3, 4],
      queueState: { items: [{ value: 30, state: 'default' }, { value: 40, state: 'default' }, { value: 50, state: 'current' }], operation: 'enqueue', operationValue: 50 },
    },
    {
      stepIndex: 9,
      title: 'Dequeue() → Returns 30',
      explanation: 'Dequeuing 30 (arrived before 40 and 50). Queue is now [40, 50]. The FIFO principle ensures fair processing order.',
      narrationText: 'Dequeuing 30. Queue is now 40 and 50.',
      codeHighlightLines: [6, 7, 8],
      queueState: { items: [{ value: 40, state: 'default' }, { value: 50, state: 'default' }], operation: 'dequeue', operationValue: 30 },
    },
    {
      stepIndex: 10,
      title: 'Dequeue() → Returns 40',
      explanation: 'Dequeuing 40. Queue is now [50]. Only one element remains.',
      narrationText: 'Dequeuing 40. Only 50 remains in the queue.',
      codeHighlightLines: [6, 7, 8],
      queueState: { items: [{ value: 50, state: 'default' }], operation: 'dequeue', operationValue: 40 },
    },
    {
      stepIndex: 11,
      title: 'Dequeue() → Returns 50',
      explanation: 'Dequeuing 50, the last element. Queue is now empty. Every element was served in the exact order it arrived — First In, First Out!',
      narrationText: 'Dequeuing 50. The queue is now empty. All elements were served in FIFO order.',
      codeHighlightLines: [6, 7, 8],
      queueState: { items: [], operation: 'dequeue', operationValue: 50 },
    },
    {
      stepIndex: 12,
      title: 'Queue is Empty',
      explanation: 'The queue is empty. Calling dequeue() on an empty queue would throw an error ("Queue Underflow"). Always check isEmpty() before dequeuing in real code.',
      narrationText: 'The queue is empty. All enqueue and dequeue operations are complete.',
      codeHighlightLines: [6],
      queueState: { items: [], operation: null },
    },
  ],
  videos: [
    {
      videoId: 'wjI1WNcIntg',
      title: 'Queue Data Structure',
      channelName: 'CS Dojo',
      duration: '7:52',
      description: 'Introduction to the Queue data structure and FIFO principle.',
    },
    {
      videoId: 'PjQdvpWfCmE',
      title: 'Queue in 3 Minutes',
      channelName: 'Michael Sambol',
      duration: '3:00',
      description: 'Quick visual walkthrough of Queue operations.',
    },
  ],
  relatedProblems: ['implement-queue', 'sliding-window-maximum'],
  prerequisites: ['arrays'],
  tags: ['data-structure', 'fifo', 'linear'],
  realWorldExamples: [
    {
      emoji: '🎫',
      title: 'Movie Theater Ticket Line',
      scenario: 'People line up to buy tickets at a movie theater. The first person in line gets served first, regardless of how long others have been waiting.',
      howItApplies: 'The ticket line is a queue. Each person who joins stands at the rear. The cashier serves from the front. First come, first served — FIFO ensures fairness.',
    },
    {
      emoji: '🖨️',
      title: 'Printer Job Queue',
      scenario: 'In an office, multiple people send print jobs to a shared printer at the same time. Jobs must be printed one at a time.',
      howItApplies: 'The operating system maintains a print queue. Each submitted job is enqueued at the rear. The printer dequeues and processes from the front. The first job sent prints first — ensuring fair, ordered processing.',
    },
    {
      emoji: '🌐',
      title: 'Web Server Request Handling',
      scenario: 'A web server receives thousands of HTTP requests per second. It can only process a limited number simultaneously.',
      howItApplies: 'Incoming requests are placed in a queue. Worker threads dequeue requests one at a time for processing. This ensures requests are handled in the order they arrive and no request is skipped or starved.',
    },
  ],
};
