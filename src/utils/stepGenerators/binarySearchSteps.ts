import type { VisualizerFrame, ArrayVisualizerState } from '../../types/topic.types';

function makeArr(
  values: number[],
  left: number,
  right: number,
  mid: number,
  foundIdx: number = -1
): ArrayVisualizerState {
  return {
    cells: values.map((v, i) => ({
      value: v,
      state:
        foundIdx === i
          ? ('found' as const)
          : i === mid && left <= right
          ? ('compare' as const)
          : i >= left && i <= right
          ? ('current' as const)
          : ('eliminated' as const),
    })),
    pointers: [
      ...(left <= right ? [{ index: left, label: 'L', color: '#4ade80' }] : []),
      ...(mid >= 0 && left <= right ? [{ index: mid, label: 'mid', color: '#f59e0b' }] : []),
      ...(right >= 0 && left <= right ? [{ index: right, label: 'R', color: '#f87171' }] : []),
    ],
  };
}

export function generateBinarySearchSteps(sortedArr: number[], target: number): VisualizerFrame[] {
  // ensure sorted
  const arr = [...sortedArr].sort((a, b) => a - b);
  const frames: VisualizerFrame[] = [];
  let idx = 0;
  let left = 0;
  let right = arr.length - 1;
  let iteration = 0;

  const push = (
    state: ArrayVisualizerState,
    title: string,
    explanation: string,
    narration: string,
    codeLines: number[]
  ) => {
    frames.push({ stepIndex: idx++, title, explanation, narrationText: narration, codeHighlightLines: codeLines, arrayState: state });
  };

  push(
    makeArr(arr, left, right, -1),
    `Binary Search for Target = ${target}`,
    `Searching for ${target} in sorted array [${arr.join(', ')}]. Binary Search halves the search space each step. Start: left=${left}, right=${right}.`,
    `Searching for ${target} in a sorted array of ${arr.length} elements.`,
    [1, 2]
  );

  let found = false;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    iteration++;

    push(
      makeArr(arr, left, right, mid),
      `Iteration ${iteration}: mid=${mid}, arr[mid]=${arr[mid]}`,
      `left=${left}, right=${right}. Compute mid = ⌊(${left}+${right})/2⌋ = ${mid}. Middle element is arr[${mid}] = ${arr[mid]}.`,
      `Middle index is ${mid}, value is ${arr[mid]}.`,
      [3, 4]
    );

    if (arr[mid] === target) {
      push(
        makeArr(arr, left, right, mid, mid),
        `Found! arr[${mid}] = ${target}`,
        `arr[${mid}] = ${arr[mid]} equals target ${target}. Found at index ${mid} in ${iteration} step${iteration > 1 ? 's' : ''}!`,
        `Found ${target} at index ${mid}! Search complete.`,
        [5]
      );
      found = true;
      break;
    } else if (arr[mid] < target) {
      push(
        makeArr(arr, left, right, mid),
        `arr[${mid}]=${arr[mid]} < ${target} — Search Right Half`,
        `${arr[mid]} < target ${target}. Target must be in the right half. Set left = mid + 1 = ${mid + 1}. Eliminate indices 0–${mid}.`,
        `${arr[mid]} is less than ${target}. Moving left pointer to ${mid + 1}.`,
        [8, 9]
      );
      left = mid + 1;
    } else {
      push(
        makeArr(arr, left, right, mid),
        `arr[${mid}]=${arr[mid]} > ${target} — Search Left Half`,
        `${arr[mid]} > target ${target}. Target must be in the left half. Set right = mid - 1 = ${mid - 1}. Eliminate indices ${mid}–${arr.length - 1}.`,
        `${arr[mid]} is greater than ${target}. Moving right pointer to ${mid - 1}.`,
        [6, 7]
      );
      right = mid - 1;
    }
  }

  if (!found) {
    push(
      makeArr(arr, -1, -1, -1),
      `${target} Not Found`,
      `Search space exhausted (left > right). ${target} is not in the array. Binary Search terminates after ${iteration} step${iteration > 1 ? 's' : ''}.`,
      `${target} was not found in the array. Search complete.`,
      [10]
    );
  }

  return frames;
}
