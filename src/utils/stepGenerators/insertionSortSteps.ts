import type { VisualizerFrame, ArrayVisualizerState } from '../../types/topic.types';

function makeArr(
  values: number[],
  currentIdx: number = -1,
  compareIdx: number[] = [],
  sortedTo: number = 1
): ArrayVisualizerState {
  return {
    cells: values.map((v, i) => ({
      value: v,
      state:
        i === currentIdx
          ? ('current' as const)
          : compareIdx.includes(i)
          ? ('compare' as const)
          : i < sortedTo
          ? ('sorted' as const)
          : ('default' as const),
    })),
    pointers: [
      ...(currentIdx >= 0 ? [{ index: currentIdx, label: 'key', color: '#a78bfa' }] : []),
    ],
  };
}

export function generateInsertionSortSteps(inputArr: number[]): VisualizerFrame[] {
  const a = [...inputArr];
  const n = a.length;
  const frames: VisualizerFrame[] = [];
  let idx = 0;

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
    makeArr([...a], -1, [], 1),
    'Initial Array',
    `We start with [${a.join(', ')}]. Insertion Sort builds a sorted array one element at a time. The first element is already trivially "sorted". We'll insert each remaining element into its correct position in the sorted portion.`,
    `Here is our unsorted array. The first element is already sorted. We insert each subsequent element into its correct position.`,
    [1]
  );

  for (let i = 1; i < n; i++) {
    const key = a[i];

    push(
      makeArr([...a], i, [], i),
      `Pick Key: ${key} (position ${i})`,
      `Picking up element ${key} from position ${i} as the key. The sorted portion is [${a.slice(0, i).join(', ')}]. We need to find the correct position for ${key} within this sorted region.`,
      `Picking up ${key} from position ${i}. Finding where to insert it in the sorted portion.`,
      [3, 4]
    );

    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      push(
        makeArr([...a], i, [j], i),
        `${a[j]} > ${key} — Shift Right`,
        `Comparing ${key} (key) with ${a[j]} at position ${j}. Since ${a[j]} > ${key}, we shift ${a[j]} one position to the right to make room for the key.`,
        `${a[j]} is greater than ${key}. Shifting ${a[j]} right.`,
        [5, 6]
      );
      a[j + 1] = a[j];
      j--;
      push(
        makeArr([...a], j + 1, [], i),
        `Shifted — Gap at position ${j + 1}`,
        `Shifted ${a[j + 2]} to position ${j + 2}. A gap now exists at position ${j + 1}. ${j >= 0 ? `Continuing to compare with ${a[j]}.` : 'Reached the beginning of the array.'}`,
        `Shifted right. Gap now at position ${j + 1}.`,
        [5, 6]
      );
    }

    a[j + 1] = key;
    push(
      makeArr([...a], -1, [], i + 1),
      `Insert ${key} at position ${j + 1}`,
      `Inserting ${key} at position ${j + 1}. The sorted portion is now [${a.slice(0, i + 1).join(', ')}] — correct order up to index ${i}.`,
      `Inserting ${key} at position ${j + 1}. Sorted portion now has ${i + 1} elements.`,
      [7]
    );
  }

  push(
    makeArr([...a], -1, [], n),
    'Array Fully Sorted!',
    `Insertion Sort complete! The sorted array is [${a.join(', ')}]. Each element was inserted into its correct position. Time: O(n²) worst/avg, O(n) best case (already sorted). Space: O(1).`,
    `The array is fully sorted. Insertion Sort is complete!`,
    [9]
  );

  return frames;
}
