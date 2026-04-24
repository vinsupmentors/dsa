import { AnimatePresence, motion } from 'framer-motion';
import type { QueueVisualizerState } from '../../../types/topic.types';

interface Props {
  state: QueueVisualizerState;
}

const OP_COLORS: Record<string, string> = {
  enqueue: 'text-emerald-400',
  dequeue: 'text-red-400',
};

export function QueueRenderer({ state }: Props) {
  const { items, operation, operationValue } = state;

  return (
    <div className="flex flex-col items-center gap-6 py-6 w-full px-4">
      {/* Queue visualization — horizontal */}
      <div className="flex flex-col items-center gap-3 w-full max-w-xl">
        <span className="text-slate-400 text-sm">Queue (Front → Rear)</span>

        <div className="relative w-full min-h-20 border-2 border-dashed border-slate-600 rounded-lg p-3 flex items-center gap-2 overflow-x-auto">
          {items.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-sm">
              empty
            </div>
          )}

          <AnimatePresence>
            {items.map((item, i) => (
              <motion.div
                key={`queue-item-${i}-${item.value}`}
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`flex-shrink-0 w-14 h-14 rounded flex flex-col items-center justify-center font-bold font-mono text-lg border-2 relative ${
                  item.state === 'current'
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : item.state === 'compare'
                    ? 'bg-amber-500 border-amber-400 text-slate-900'
                    : 'bg-slate-700 border-slate-600 text-slate-200'
                }`}
              >
                {item.value}
                {i === 0 && (
                  <span className="absolute -bottom-5 text-xs text-indigo-400 font-normal">FRONT</span>
                )}
                {i === items.length - 1 && items.length > 1 && (
                  <span className="absolute -bottom-5 text-xs text-emerald-400 font-normal">REAR</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Direction arrows */}
        <div className="flex justify-between w-full max-w-xl text-xs text-slate-500">
          <span>← DEQUEUE (front)</span>
          <span>ENQUEUE (rear) →</span>
        </div>
      </div>

      {/* Operation info */}
      <div className="flex gap-4 items-start">
        {operation && (
          <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 space-y-2 min-w-36">
            <div className={`font-bold text-base font-mono ${OP_COLORS[operation] ?? 'text-white'}`}>
              {operation.toUpperCase()}({operationValue !== undefined ? operationValue : ''})
            </div>
            {operation === 'dequeue' && operationValue !== undefined && (
              <div className="text-slate-400 text-xs">
                Removed: <span className="text-white font-mono">{operationValue}</span>
              </div>
            )}
            {operation === 'enqueue' && (
              <div className="text-slate-400 text-xs">Added to rear</div>
            )}
          </div>
        )}

        <div className="bg-slate-800 rounded-lg p-3 border border-slate-700">
          <div className="text-slate-400 text-xs mb-1">Size</div>
          <div className="text-white font-bold text-2xl font-mono">{items.length}</div>
        </div>
      </div>
    </div>
  );
}
