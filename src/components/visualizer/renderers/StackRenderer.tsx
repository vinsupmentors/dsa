import { AnimatePresence, motion } from 'framer-motion';
import type { StackVisualizerState } from '../../../types/topic.types';

interface Props {
  state: StackVisualizerState;
}

const OP_COLORS: Record<string, string> = {
  push: 'text-emerald-400',
  pop: 'text-red-400',
  peek: 'text-amber-400',
};

export function StackRenderer({ state }: Props) {
  const { items, operation, operationValue } = state;

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <div className="flex gap-12 items-end">
        {/* Stack visualization */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-slate-400 text-sm mb-2">Stack</span>

          {/* Stack container */}
          <div className="relative w-32 min-h-48 border-2 border-dashed border-slate-600 rounded-lg p-2 flex flex-col-reverse gap-2">
            {items.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-slate-600 text-sm">
                empty
              </div>
            )}

            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div
                  key={`stack-item-${i}-${item.value}`}
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 60, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`w-full h-12 rounded flex items-center justify-center font-bold font-mono text-lg border-2 ${
                    item.state === 'current'
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : item.state === 'compare'
                      ? 'bg-amber-500 border-amber-400 text-slate-900'
                      : 'bg-slate-700 border-slate-600 text-slate-200'
                  }`}
                >
                  {item.value}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Top indicator */}
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <span>↑ TOP</span>
          </div>
        </div>

        {/* Operation info */}
        <div className="flex flex-col gap-3 text-sm">
          {operation && (
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 space-y-2">
              <div className={`font-bold text-base font-mono ${OP_COLORS[operation] ?? 'text-white'}`}>
                {operation.toUpperCase()}({operationValue !== undefined ? operationValue : ''})
              </div>
              {operation === 'pop' && operationValue !== undefined && (
                <div className="text-slate-400 text-xs">Returns: <span className="text-white font-mono">{operationValue}</span></div>
              )}
              {operation === 'peek' && (
                <div className="text-slate-400 text-xs">No removal — just reading top</div>
              )}
            </div>
          )}

          <div className="bg-slate-800 rounded-lg p-3 border border-slate-700">
            <div className="text-slate-400 text-xs mb-1">Size</div>
            <div className="text-white font-bold text-2xl font-mono">{items.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
