import type { VisualizerFrame, ArrayVisualizerState } from '../../types/topic.types';

function makeArr(
  values: number[],
  compareIdx: number[] = [],
  swapIdx: [number, number] | undefined = undefined,
  sortedFrom: number = values.length,
  pointerI: number = -1,
  pointerJ: number = -1
): ArrayVisualizerState {
  return {
    cells: values.map((v, i) => ({
      value: v,
      state:
        i >= sortedFrom
          ? ('sorted' as const)
          : swapIdx && (i === swapIdx[0] || i === swapIdx[1])
          ? ('swap' as const)
          : compareIdx.includes(i)
          ? ('compare' as const)
          : ('default' as const),
    })),
    pointers: [
      ...(pointerI >= 0 ? [{ index: pointerI, label: 'i', color: '#60a5fa' }] : []),
      ...(pointerJ >= 0 ? [{ index: pointerJ, label: 'j', color: '#f59e0b' }] : []),
    ],
    swapIndices: swapIdx,
  };
}

export function generateBubbleSortSteps(inputArr: number[]): VisualizerFrame[] {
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
    makeArr([...a]),
    'Initial Array',
    `We start with the unsorted array [${a.join(', ')}]. Bubble Sort repeatedly compares adjacent elements and swaps them if out of order. The largest unsorted element "bubbles up" to its correct position each pass.`,
    `Here is our unsorted array with ${n} elements. Bubble Sort will compare adjacent pairs.`,
    [1]
  );

  for (let i = 0; i < n - 1; i++) {
    push(
      makeArr([...a], [], undefined, n - i, i),
      `Pass ${i + 1} — Start`,
      `Beginning pass ${i + 1}. The last ${i} element${i !== 1 ? 's are' : ' is'} already sorted (shown in green). We scan from index 0 to ${n - i - 2}.`,
      `Starting pass ${i + 1}. Scanning adjacent pairs from the beginning.`,
      [2, 3]
    );

    for (let j = 0; j < n - i - 1; j++) {
      push(
        makeArr([...a], [j, j + 1], undefined, n - i, i, j),
        `Compare [${a[j]}] and [${a[j + 1]}]`,
        `Comparing element at position ${j} (value ${a[j]}) with position ${j + 1} (value ${a[j + 1]}). ${a[j] > a[j + 1] ? `Since ${a[j]} > ${a[j + 1]}, they must be swapped.` : `Since ${a[j]} ≤ ${a[j + 1]}, no swap needed.`}`,
        `Comparing ${a[j]} and ${a[j + 1]}. ${a[j] > a[j + 1] ? 'Swapping.' : 'No swap needed.'}`,
        [4, 5]
      );

      if (a[j] > a[j + 1]) {
        push(
          makeArr([...a], [], [j, j + 1] as [number, number], n - i, i, j),
          `Swap ${a[j]} ↔ ${a[j + 1]}`,
          `Swapping ${a[j]} and ${a[j + 1]}. The smaller value moves left, the larger moves right — one step closer to its final sorted position.`,
          `Swapping ${a[j]} and ${a[j + 1]}.`,
          [6]
        );
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        push(
          makeArr([...a], [j, j + 1], undefined, n - i, i, j),
          `After Swap`,
          `Swap complete. Array is now [${a.join(', ')}].`,
          `Swap done. Moving to next pair.`,
          [6]
        );
      }
    }

    push(
      makeArr([...a], [], undefined, n - i - 1, i),
      `Pass ${i + 1} Complete — ${a[n - i - 1]} is Sorted`,
      `Pass ${i + 1} done. ${a[n - i - 1]} has bubbled to position ${n - i - 1} — its correct final position (shown in green).`,
      `Pass ${i + 1} complete. ${a[n - i - 1]} is now correctly placed.`,
      [2]
    );
  }

  push(
    makeArr([...a], [], undefined, 0),
    'Array Fully Sorted!',
    `Bubble Sort complete! The sorted array is [${a.join(', ')}]. Completed in ${n - 1} passes. Time: O(n²), Space: O(1).`,
    `The array is fully sorted. Bubble Sort is complete!`,
    [8]
  );

  return frames;
}
