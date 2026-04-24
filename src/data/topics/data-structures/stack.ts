import type { DSATopic } from '../../../types/topic.types';

export const stackTopic: DSATopic = {
  id: 'stack',
  slug: 'stack',
  title: 'Stack',
  categorySlug: 'data-structures',
  difficulty: 'Beginner',
  timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
  spaceComplexity: 'O(n)',
  description: `
## What is a Stack?

A Stack is a linear data structure that follows the **Last In, First Out (LIFO)** principle. The last element added is the first one to be removed — just like a stack of plates!

## Core Operations

| Operation | Description | Time |
|---|---|---|
| **push(x)** | Add element x to the top | O(1) |
| **pop()** | Remove and return the top element | O(1) |
| **peek()** | View the top element without removing | O(1) |
| **isEmpty()** | Check if the stack is empty | O(1) |

## Real-World Examples

- **Browser back button** — each page visited is pushed; back pops it
- **Undo/Redo** in text editors
- **Function call stack** — each function call is pushed; returns pop it
- **Balanced parentheses checking**
  `,
  pseudocode: [
    'Stack uses a dynamic array or linked list',
    '',
    'push(x):',
    '  append x to top of stack',
    '',
    'pop():',
    '  if stack is empty: error',
    '  remove and return top element',
    '',
    'peek():',
    '  if stack is empty: error',
    '  return top element (no removal)',
  ],
  visualizerType: 'stack',
  steps: [
    {
      stepIndex: 0,
      title: 'Empty Stack',
      explanation: 'We start with an empty stack. A stack grows upward — the most recently added element sits at the top.',
      narrationText: 'Here is an empty stack. We will push and pop elements.',
      codeHighlightLines: [1],
      stackState: { items: [], operation: null },
    },
    {
      stepIndex: 1,
      title: 'Push(10)',
      explanation: 'We push 10 onto the stack. It becomes the only element and is at the top.',
      narrationText: 'Pushing 10. It becomes the top of the stack.',
      codeHighlightLines: [3, 4],
      stackState: {
        items: [{ value: 10, state: 'current' }],
        operation: 'push',
        operationValue: 10,
      },
    },
    {
      stepIndex: 2,
      title: 'Push(20)',
      explanation: 'We push 20. It sits on top of 10. The stack now has two elements; 20 is at the top.',
      narrationText: 'Pushing 20 on top of 10.',
      codeHighlightLines: [3, 4],
      stackState: {
        items: [{ value: 10, state: 'default' }, { value: 20, state: 'current' }],
        operation: 'push',
        operationValue: 20,
      },
    },
    {
      stepIndex: 3,
      title: 'Push(30)',
      explanation: 'We push 30. The stack is now [10, 20, 30] — 30 is at the top.',
      narrationText: 'Pushing 30. Stack is now 10, 20, 30.',
      codeHighlightLines: [3, 4],
      stackState: {
        items: [
          { value: 10, state: 'default' },
          { value: 20, state: 'default' },
          { value: 30, state: 'current' },
        ],
        operation: 'push',
        operationValue: 30,
      },
    },
    {
      stepIndex: 4,
      title: 'Peek()',
      explanation: 'Peek looks at the top element (30) without removing it. The stack remains unchanged.',
      narrationText: 'Peeking at the top. The top element is 30.',
      codeHighlightLines: [10, 11],
      stackState: {
        items: [
          { value: 10, state: 'default' },
          { value: 20, state: 'default' },
          { value: 30, state: 'compare' },
        ],
        operation: 'peek',
      },
    },
    {
      stepIndex: 5,
      title: 'Pop() → returns 30',
      explanation: 'Pop removes and returns the top element, 30. The stack now has [10, 20]. LIFO: last in (30), first out.',
      narrationText: 'Popping 30 from the top. Stack now has 10 and 20.',
      codeHighlightLines: [6, 7, 8],
      stackState: {
        items: [
          { value: 10, state: 'default' },
          { value: 20, state: 'current' },
        ],
        operation: 'pop',
        operationValue: 30,
      },
    },
    {
      stepIndex: 6,
      title: 'Pop() → returns 20',
      explanation: 'Pop removes 20. Stack now has only [10].',
      narrationText: 'Popping 20. Only 10 remains.',
      codeHighlightLines: [6, 7, 8],
      stackState: {
        items: [{ value: 10, state: 'current' }],
        operation: 'pop',
        operationValue: 20,
      },
    },
    {
      stepIndex: 7,
      title: 'Pop() → returns 10 (Stack Empty)',
      explanation: 'Pop removes the last element, 10. The stack is now empty. Trying to pop from an empty stack would cause an error.',
      narrationText: 'Popping 10. Stack is now empty.',
      codeHighlightLines: [6, 7, 8],
      stackState: {
        items: [],
        operation: 'pop',
        operationValue: 10,
      },
    },
  ],
  videos: [
    {
      videoId: 'I37kGX-nZEI',
      title: 'Data Structures: Stacks and Queues',
      channelName: 'HackerRank',
      duration: '9:23',
      description: 'Clear introduction to Stack and Queue data structures.',
    },
    {
      videoId: 'F1F2imiOJfk',
      title: 'Stack Data Structure',
      channelName: 'mycodeschool',
      duration: '5:45',
      description: 'Detailed explanation with visual examples.',
    },
  ],
  relatedProblems: ['valid-parentheses', 'min-stack'],
  prerequisites: [],
  tags: ['data-structure', 'lifo', 'stack'],
  customInputType: 'other',
  realWorldExamples: [
    {
      emoji: '🍽️',
      title: 'Stack of Plates in a Cafeteria',
      scenario:
        'In a cafeteria, clean plates are stacked on a spring-loaded dispenser. Cafeteria workers place (push) clean plates onto the top, and customers always take (pop) from the top. Nobody ever reaches into the middle of the stack.',
      howItApplies:
        'This is LIFO — Last In, First Out — the defining property of a Stack. The last plate pushed onto the stack is the first one a customer picks up. Programmatically, a call stack works the same way: the most recent function call is resolved first before returning to earlier ones.',
    },
    {
      emoji: '↩️',
      title: 'Browser Back Button',
      scenario:
        'You visit Google → then Wikipedia → then a YouTube video. When you click Back, you go to Wikipedia, then Back again takes you to Google. The browser never jumps out of order.',
      howItApplies:
        'Each page visit is pushed onto a stack. Clicking Back pops the top page off the stack and displays the previous one. This is why you always go back in exactly reverse order of your visits — it\'s a Stack.',
    },
    {
      emoji: '📝',
      title: 'Undo / Redo in a Text Editor',
      scenario:
        'You type "Hello", then "World", then delete a word. Pressing Ctrl+Z undoes the delete, then Ctrl+Z again undoes "World". Each undo reverses the most recent action.',
      howItApplies:
        'Every action you take is pushed onto an undo stack. Ctrl+Z pops the last action and reverses it. This is a Stack — the most recent change is the first to be undone. Many text editors use a second "redo stack" to implement Ctrl+Y.',
    },
  ],
};
