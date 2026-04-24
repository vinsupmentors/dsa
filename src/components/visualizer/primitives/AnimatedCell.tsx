import { motion } from 'framer-motion';
import type { CellState } from '../../../types/topic.types';

const STATE_COLORS: Record<CellState, string> = {
  default: 'bg-slate-700 border-slate-600 text-slate-200',
  compare: 'bg-amber-500 border-amber-400 text-slate-900',
  swap: 'bg-red-500 border-red-400 text-white',
  sorted: 'bg-emerald-500 border-emerald-400 text-slate-900',
  pivot: 'bg-purple-500 border-purple-400 text-white',
  current: 'bg-blue-500 border-blue-400 text-white',
  found: 'bg-green-400 border-green-300 text-slate-900',
  eliminated: 'bg-slate-800 border-slate-700 text-slate-500 opacity-40',
};

interface Props {
  value: number;
  state: CellState;
  index: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: 'w-10 h-10 text-sm',
  md: 'w-14 h-14 text-base',
  lg: 'w-16 h-16 text-lg',
};

export function AnimatedCell({ value, state, index, label, size = 'md' }: Props) {
  return (
    <div className="flex flex-col items-center gap-1">
      <motion.div
        layout
        key={`cell-${index}`}
        className={`${SIZES[size]} rounded-lg border-2 flex items-center justify-center font-bold font-mono transition-colors duration-300 ${STATE_COLORS[state]}`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{
          scale: state === 'compare' || state === 'swap' ? 1.1 : 1,
          opacity: state === 'eliminated' ? 0.4 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {value}
      </motion.div>
      {label && (
        <span className="text-xs text-slate-400 font-mono">{label}</span>
      )}
      <span className="text-xs text-slate-500">{index}</span>
    </div>
  );
}
