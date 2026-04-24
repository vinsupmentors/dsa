import type { VisualizerFrame, ArrayVisualizerState } from '../../types/topic.types';

function makeArr(
  values: number[],
  currentIdx: number = -1,
  foundIdx: number = -1,
  eliminatedUpTo: number = -1
): ArrayVisualizerState {
  return {
    cells: values.map((v, i) => ({
      value: v,
      state:
        i === foundIdx
          ? ('found' as const)
          : i === currentIdx
          ? ('compare' as const)
          : i <= eliminatedUpTo
          ? ('eliminated' as const)
          : ('default' as const),
    })),
    pointers: [
      ...(currentIdx >= 0 && foundIdx < 0 ? [{ index: currentIdx, label: 'i', color: '#60a5fa' }] : []),
    ],
  };
}

export function generateLinearSearchSteps(inputArr: number[], target: number): VisualizerFrame[] {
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
    `Search for ${target}`,
    `We want to find ${target} in the array [${a.join(', ')}]. Linear Search checks each element one by one from left to right until it finds the target or reaches the end.`,
    `We are searching for ${target} in an array of ${n} elements. Linear search checks each element in order.`,
    [1]
  );

  let foundAt = -1;
  for (let i = 0; i < n; i++) {
    push(
      makeArr([...a], i, -1, i - 1),
      `Check index ${i}: Is ${a[i]} = ${target}?`,
      `Checking position ${i}, value ${a[i]}. ${a[i] === target ? `Yes! ${a[i]} equals ${target} — target found!` : `${a[i]} ≠ ${target} — not a match. Moving to the next element.`}`,
      `Checking ${a[i]}. ${a[i] === target ? `Found ${target}!` : 'Not a match. Moving on.'}`,
      [3, 4]
    );

    if (a[i] === target) {
      foundAt = i;
      push(
        makeArr([...a], -1, i, -1),
        `Found ${target} at index ${i}!`,
        `Success! ${target} was found at index ${i} after checking ${i + 1} element${i + 1 > 1 ? 's' : ''}. Linear Search returns the index ${i}.`,
        `Target ${target} found at index ${i}. Search complete!`,
        [5]
      );
      break;
    }
  }

  if (foundAt === -1) {
    push(
      makeArr([...a], -1, -1, n - 1),
      `${target} Not Found`,
      `Searched all ${n} elements without finding ${target}. Linear Search returns -1 to indicate the target is not in the array.`,
      `${target} is not in the array. All elements were checked. Search returns negative one.`,
      [7]
    );
  }

  return frames;
}
