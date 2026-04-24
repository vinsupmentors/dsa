import { motion, AnimatePresence } from 'framer-motion';
import type { VisualizerFrame } from '../../types/topic.types';

interface Props {
  frame: VisualizerFrame;
  pseudocode: string[];
}

export function StepExplanation({ frame, pseudocode }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Explanation text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={frame.stepIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-800 rounded-xl p-5 border border-slate-700"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">
              {frame.stepIndex + 1}
            </div>
            <h3 className="text-white font-semibold text-sm">{frame.title}</h3>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{frame.explanation}</p>
        </motion.div>
      </AnimatePresence>

      {/* Pseudocode */}
      <div className="bg-slate-900 rounded-xl p-5 border border-slate-700 overflow-auto">
        <div className="text-slate-400 text-xs font-medium mb-3 uppercase tracking-wider">
          Pseudocode
        </div>
        <pre className="text-sm font-mono">
          {pseudocode.map((line, i) => (
            <div
              key={i}
              className={`px-2 py-0.5 rounded transition-colors ${
                frame.codeHighlightLines.includes(i + 1)
                  ? 'bg-indigo-900/60 text-indigo-300 font-semibold'
                  : 'text-slate-400'
              }`}
            >
              <span className="text-slate-600 mr-3 select-none text-xs">{i + 1}</span>
              {line}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
