import { AnimatePresence, motion } from 'framer-motion';
import type { ArrayVisualizerState } from '../../../types/topic.types';
import { AnimatedCell } from '../primitives/AnimatedCell';

interface Props {
  state: ArrayVisualizerState;
}

const CELL_WIDTH = 72; // px — width + gap

export function ArrayRenderer({ state }: Props) {
  const { cells, pointers, swapIndices } = state;

  // Compute display order (handle swap animation by reordering)
  const displayCells = swapIndices
    ? (() => {
        const copy = [...cells];
        [copy[swapIndices[0]], copy[swapIndices[1]]] = [copy[swapIndices[1]], copy[swapIndices[0]]];
        return copy;
      })()
    : cells;

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      {/* Cells row */}
      <div className="relative">
        {/* Pointer arrows (rendered below cells) */}
        <div className="relative h-8 mb-2" style={{ width: cells.length * CELL_WIDTH }}>
          {pointers.map((p) => (
            <motion.div
              key={p.label}
              className="absolute flex flex-col items-center"
              style={{ left: p.index * CELL_WIDTH + CELL_WIDTH / 2, transform: 'translateX(-50%)' }}
              animate={{ left: p.index * CELL_WIDTH + CELL_WIDTH / 2 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            >
              <div
                className="px-1.5 py-0.5 rounded text-xs font-bold font-mono"
                style={{ backgroundColor: p.color ?? '#60a5fa', color: '#0f172a' }}
              >
                {p.label}
              </div>
              <div
                className="w-0 h-0"
                style={{
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderTop: `8px solid ${p.color ?? '#60a5fa'}`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Cells */}
        <div className="flex gap-2">
          <AnimatePresence>
            {displayCells.map((cell, i) => (
              <motion.div
                key={`cell-${i}`}
                layout
                layoutId={`cell-val-${cell.value}`}
              >
                <AnimatedCell
                  value={cell.value}
                  state={cell.state}
                  index={i}
                  size={cells.length > 10 ? 'sm' : 'md'}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 text-xs">
        {[
          { color: 'bg-slate-700', label: 'Unsorted' },
          { color: 'bg-amber-500', label: 'Comparing' },
          { color: 'bg-red-500', label: 'Swapping' },
          { color: 'bg-emerald-500', label: 'Sorted' },
          { color: 'bg-purple-500', label: 'Pivot' },
          { color: 'bg-blue-500', label: 'Current Range' },
          { color: 'bg-green-400', label: 'Found' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded ${color}`} />
            <span className="text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
