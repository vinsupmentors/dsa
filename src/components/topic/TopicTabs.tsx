import { useState } from 'react';
import { BookOpen, Play, PlayCircle, Code2 } from 'lucide-react';
import type { DSATopic } from '../../types/topic.types';
import { VisualizerShell } from '../visualizer/VisualizerShell';
import { VideoPanel } from '../youtube/VideoPanel';

interface Props {
  topic: DSATopic;
}

const TABS = [
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'visualize', label: 'Visualize', icon: Play },
  { id: 'videos', label: 'Videos', icon: PlayCircle },
  { id: 'problems', label: 'Problems', icon: Code2 },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function TopicTabs({ topic }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('visualize');

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 border-b border-slate-800 mb-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === id
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* ── Learn Tab ── */}
      {activeTab === 'learn' && (
        <div className="space-y-8">
          {/* Description prose */}
          <div
            className="text-slate-300 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: topic.description
                .replace(/## (.+)/g, '<h2 class="text-white text-xl font-bold mt-6 mb-3">$1</h2>')
                .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')
                .replace(/`(.+?)`/g, '<code class="bg-slate-800 text-indigo-300 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
                .replace(/\n/g, '<br/>'),
            }}
          />

          {/* Complexity cards */}
          <div>
            <h3 className="text-white font-semibold mb-4">Time &amp; Space Complexity</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Best Case', value: topic.timeComplexity.best, color: 'text-emerald-400' },
                { label: 'Average Case', value: topic.timeComplexity.average, color: 'text-amber-400' },
                { label: 'Worst Case', value: topic.timeComplexity.worst, color: 'text-red-400' },
                { label: 'Space', value: topic.spaceComplexity, color: 'text-blue-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                  <div className="text-slate-400 text-xs mb-1">{label}</div>
                  <div className={`font-mono font-bold text-lg ${color}`}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-world examples */}
          {topic.realWorldExamples?.length > 0 && (
            <div>
              <h3 className="text-white font-semibold mb-4">
                Real-World Examples
                <span className="ml-2 text-xs font-normal text-slate-400">
                  — how this algorithm appears in everyday life
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {topic.realWorldExamples.map((ex, i) => (
                  <div
                    key={i}
                    className="bg-slate-800 border border-slate-700 rounded-2xl p-5 space-y-3 hover:border-indigo-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{ex.emoji}</span>
                      <h4 className="text-white font-semibold text-sm leading-snug">{ex.title}</h4>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{ex.scenario}</p>
                    <div className="pt-3 border-t border-slate-700">
                      <div className="text-indigo-400 text-xs font-medium uppercase tracking-wider mb-1">
                        How the algorithm applies
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{ex.howItApplies}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'visualize' && <VisualizerShell topic={topic} />}

      {activeTab === 'videos' && <VideoPanel videos={topic.videos} />}

      {activeTab === 'problems' && (
        <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center text-slate-400">
          Problems section coming soon for this topic.
        </div>
      )}
    </div>
  );
}
