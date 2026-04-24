import type { VisualizerFrame, ArrayVisualizerState } from '../../types/topic.types';

function makeArr(
  values: number[],
  compareIdx: number[] = [],
  minIdx: number = -1,
  sortedTo: number = 0,
  pointerI: number = -1
): ArrayVisualizerState {
  return {
    cells: values.map((v, i) => ({
      value: v,
      state:
        i < sortedTo
          ? ('sorted' as const)
          : i === minIdx
          ? ('current' as const)
          : compareIdx.includes(i)
          ? ('compare' as const)
          : ('default' as const),
    })),
    pointers: [
      ...(pointerI >= 0 ? [{ index: pointerI, label: 'i', color: '#60a5fa' }] : []),
      ...(minIdx >= 0 && minIdx !== pointerI ? [{ index: minIdx, label: 'min', color: '#f59e0b' }] : []),
    ],
  };
}

export function generateSelectionSortSteps(inputArr: number[]): VisualizerFrame[] {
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
    `We start with the unsorted array [${a.join(', ')}]. Selection Sort works by repeatedly finding the minimum element from the unsorted portion and placing it at the beginning.`,
    `Here is our unsorted array with ${n} elements. Selection Sort will find the minimum in each pass.`,
    [1]
  );

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    push(
      makeArr([...a], [], minIndex, i, i),
      `Pass ${i + 1} — Find Minimum (Start at ${i})`,
      `Pass ${i + 1}: We assume index ${i} (value ${a[i]}) is the minimum. We'll scan the remaining unsorted elements to find if anything is smaller.`,
      `Pass ${i + 1}. Assuming position ${i} with value ${a[i]} is the minimum.`,
      [3, 4]
    );

    for (let j = i + 1; j < n; j++) {
      push(
        makeArr([...a], [j], minIndex, i, i),
        `Compare ${a[j]} with current min ${a[minIndex]}`,
        `Comparing element at position ${j} (value ${a[j]}) with current minimum ${a[minIndex]} at position ${minIndex}. ${a[j] < a[minIndex] ? `${a[j]} is smaller — updating minimum!` : `${a[j]} is not smaller — minimum stays at position ${minIndex}.`}`,
        `Comparing ${a[j]} with current minimum ${a[minIndex]}. ${a[j] < a[minIndex] ? 'New minimum found!' : 'No change.'}`,
        [5, 6]
      );

      if (a[j] < a[minIndex]) {
        minIndex = j;
        push(
          makeArr([...a], [], minIndex, i, i),
          `New Minimum Found: ${a[minIndex]}`,
          `Updated minimum to position ${minIndex} (value ${a[minIndex]}). This is now the smallest value seen so far in the unsorted portion.`,
          `New minimum is ${a[minIndex]} at position ${minIndex}.`,
          [6]
        );
      }
    }

    if (minIndex !== i) {
      push(
        makeArr([...a], [], minIndex, i, i),
        `Swap ${a[i]} ↔ ${a[minIndex]}`,
        `Minimum value ${a[minIndex]} found at position ${minIndex}. Swapping it with ${a[i]} at position ${i} to place it in its correct sorted position.`,
        `Swapping ${a[i]} with minimum ${a[minIndex]}.`,
        [8]
      );
      [a[i], a[minIndex]] = [a[minIndex], a[i]];
    }

    push(
      makeArr([...a], [], -1, i + 1, i),
      `Pass ${i + 1} Complete — ${a[i]} is Sorted`,
      `Pass ${i + 1} done. ${a[i]} is now in its correct final position (shown in green). The sorted region grows by one element each pass.`,
      `Pass ${i + 1} complete. ${a[i]} is now correctly placed.`,
      [3]
    );
  }

  push(
    makeArr([...a], [], -1, n),
    'Array Fully Sorted!',
    `Selection Sort complete! The sorted array is [${a.join(', ')}]. Completed in ${n - 1} passes with exactly ${((n - 1) * n) / 2} comparisons. Time: O(n²), Space: O(1).`,
    `The array is fully sorted. Selection Sort is complete!`,
    [10]
  );

  return frames;
}
