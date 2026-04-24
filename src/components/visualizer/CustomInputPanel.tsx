import { useState } from 'react';
import { Shuffle, Play, AlertCircle, Pencil, Target } from 'lucide-react';
import type { VisualizerFrame } from '../../types/topic.types';
import { generateBubbleSortSteps } from '../../utils/stepGenerators/bubbleSortSteps';
import { generateSelectionSortSteps } from '../../utils/stepGenerators/selectionSortSteps';
import { generateInsertionSortSteps } from '../../utils/stepGenerators/insertionSortSteps';
import { generateBinarySearchSteps } from '../../utils/stepGenerators/binarySearchSteps';

type AlgoType = 'bubble-sort' | 'selection-sort' | 'insertion-sort' | 'binary-search' | 'other';

interface Props {
  algoType: AlgoType;
  onGenerate: (frames: VisualizerFrame[]) => void;
  onReset: () => void;
  isCustomActive: boolean;
}

function randomArray(len = 7, max = 99): number[] {
  return Array.from({ length: len }, () => Math.floor(Math.random() * max) + 1);
}

function parseInput(raw: string): number[] | null {
  const parts = raw.split(/[\s,]+/).filter(Boolean);
  const nums = parts.map(Number);
  if (nums.some(isNaN)) return null;
  if (nums.length < 2 || nums.length > 12) return null;
  return nums;
}

export function CustomInputPanel({ algoType, onGenerate, onReset, isCustomActive }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [arrayInput, setArrayInput] = useState('');
  const [targetInput, setTargetInput] = useState('');
  const [error, setError] = useState('');

  if (algoType === 'other') return null;

  const isBinarySearch = algoType === 'binary-search';
  const isSortAlgo = ['bubble-sort', 'selection-sort', 'insertion-sort'].includes(algoType);

  const handleGenerate = () => {
    setError('');
    const arr = parseInput(arrayInput);
    if (!arr) {
      setError('Enter 2–12 numbers separated by commas. E.g. 3, 14, 27, 45, 81');
      return;
    }

    if (isBinarySearch) {
      const t = parseInt(targetInput.trim());
      if (isNaN(t)) {
        setError('Enter a valid target number to search for.');
        return;
      }
      onGenerate(generateBinarySearchSteps(arr, t));
    } else if (algoType === 'selection-sort') {
      onGenerate(generateSelectionSortSteps(arr));
    } else if (algoType === 'insertion-sort') {
      onGenerate(generateInsertionSortSteps(arr));
    } else {
      onGenerate(generateBubbleSortSteps(arr));
    }
    setExpanded(false);
  };

  const handleShuffle = () => {
    const arr = randomArray(isBinarySearch ? 9 : isSortAlgo ? 7 : 7, 90);
    setArrayInput(arr.join(', '));
    if (isBinarySearch) {
      // Pick a target that exists ~70% of the time
      const useExisting = Math.random() > 0.3;
      setTargetInput(useExisting ? String(arr[Math.floor(Math.random() * arr.length)]) : String(Math.floor(Math.random() * 90) + 1));
    }
    setError('');
  };

  return (
    <div className="border border-slate-700 rounded-xl overflow-hidden">
      {/* Header toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-800/80 hover:bg-slate-800 transition-colors text-sm"
      >
        <div className="flex items-center gap-2 text-slate-300">
          <Pencil size={14} className="text-indigo-400" />
          <span className="font-medium">Try with your own input</span>
          {isCustomActive && (
            <span className="px-2 py-0.5 rounded-full bg-indigo-900/60 text-indigo-400 text-xs border border-indigo-800">
              Custom active
            </span>
          )}
        </div>
        <span className="text-slate-500 text-xs">{expanded ? '▲ collapse' : '▼ expand'}</span>
      </button>

      {expanded && (
        <div className="px-4 py-4 bg-slate-900/50 space-y-4">
          {/* Array input */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-medium">
              {isBinarySearch ? 'Array (will be sorted automatically)' : isSortAlgo ? 'Array to sort' : 'Array'} — 2 to 12 numbers
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={arrayInput}
                onChange={(e) => { setArrayInput(e.target.value); setError(''); }}
                placeholder="e.g. 64, 34, 25, 12, 22, 11, 90"
                className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
              />
              <button
                onClick={handleShuffle}
                className="px-3 py-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors"
                title="Random input"
              >
                <Shuffle size={15} />
              </button>
            </div>
          </div>

          {/* Target input (binary search only) */}
          {isBinarySearch && (
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-medium">
                Target to search for
              </label>
              <div className="flex gap-2 items-center">
                <Target size={14} className="text-amber-400 flex-shrink-0" />
                <input
                  type="number"
                  value={targetInput}
                  onChange={(e) => { setTargetInput(e.target.value); setError(''); }}
                  placeholder="e.g. 23"
                  className="w-32 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs">
              <AlertCircle size={13} />
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
            >
              <Play size={14} /> Visualize My Input
            </button>
            {isCustomActive && (
              <button
                onClick={() => { onReset(); setArrayInput(''); setTargetInput(''); }}
                className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm transition-colors"
              >
                Reset to Default
              </button>
            )}
          </div>

          <p className="text-slate-600 text-xs">
            Tip: Use the shuffle button to generate a random example, then tweak it.
          </p>
        </div>
      )}
    </div>
  );
}
