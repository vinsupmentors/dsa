import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { categories } from '../data/registry';
import { useProgressStore } from '../store/progress.store';
import type { DSACategory } from '../types/topic.types';

const CATEGORY_GRADIENTS: Record<string, string> = {
  indigo: 'from-indigo-900/40 to-indigo-900/10 border-indigo-800/50 hover:border-indigo-700',
  violet: 'from-violet-900/40 to-violet-900/10 border-violet-800/50 hover:border-violet-700',
  emerald: 'from-emerald-900/40 to-emerald-900/10 border-emerald-800/50 hover:border-emerald-700',
  amber: 'from-amber-900/40 to-amber-900/10 border-amber-800/50 hover:border-amber-700',
  rose: 'from-rose-900/40 to-rose-900/10 border-rose-800/50 hover:border-rose-700',
  cyan: 'from-cyan-900/40 to-cyan-900/10 border-cyan-800/50 hover:border-cyan-700',
};

const ICON_COLORS: Record<string, string> = {
  indigo: 'text-indigo-400',
  violet: 'text-violet-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
  rose: 'text-rose-400',
  cyan: 'text-cyan-400',
};

function CategoryCard({ category }: { category: DSACategory }) {
  const { isTopicCompleted } = useProgressStore();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (LucideIcons as any)[category.icon] ?? LucideIcons.BookOpen;
  const completedCount = category.topics.filter((t) => isTopicCompleted(t.slug)).length;
  const gradient = CATEGORY_GRADIENTS[category.color] ?? CATEGORY_GRADIENTS.indigo;
  const iconColor = ICON_COLORS[category.color] ?? ICON_COLORS.indigo;

  return (
    <div className={`bg-gradient-to-br ${gradient} rounded-2xl border p-6 transition-all duration-200`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center ${iconColor}`}>
          <Icon size={20} />
        </div>
        {category.topics.length > 0 && (
          <span className="text-xs text-slate-500">
            {completedCount}/{category.topics.length}
          </span>
        )}
      </div>

      <h2 className="text-white font-bold text-lg mb-1">{category.title}</h2>
      <p className="text-slate-400 text-sm mb-5 leading-relaxed">{category.description}</p>

      {/* Topics list */}
      {category.topics.length > 0 ? (
        <div className="space-y-2">
          {category.topics.map((topic) => {
            const completed = isTopicCompleted(topic.slug);
            return (
              <Link
                key={topic.slug}
                to={`/topic/${category.slug}/${topic.slug}`}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-800/70 transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  {completed ? (
                    <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex-shrink-0" />
                  )}
                  <span className="text-slate-300 group-hover:text-white text-sm transition-colors">
                    {topic.title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono ${
                      topic.difficulty === 'Beginner'
                        ? 'text-emerald-500'
                        : topic.difficulty === 'Intermediate'
                        ? 'text-amber-500'
                        : 'text-red-500'
                    }`}
                  >
                    {topic.difficulty}
                  </span>
                  <ArrowRight size={12} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex items-center gap-2 text-slate-600 text-sm">
          <Lock size={13} />
          Coming soon
        </div>
      )}
    </div>
  );
}

export function HomePage() {
  const { completedTopics, solvedProblems } = useProgressStore();

  const totalTopics = categories.reduce((sum, c) => sum + c.topics.length, 0);

  return (
    <PageWrapper>
      <div className="space-y-10">
        {/* Hero */}
        <div className="text-center space-y-4 py-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/30 border border-indigo-800/50 text-indigo-400 text-sm mb-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Learn DSA Visually
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Master Data Structures<br />
            <span className="text-indigo-400">&amp; Algorithms</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Step-by-step animated visualizations, audio explanations, curated videos,
            and coding problems — all in one place.
          </p>
        </div>

        {/* Progress banner */}
        {totalTopics > 0 && (
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { label: 'Topics Completed', value: completedTopics.length, total: totalTopics, color: 'indigo' },
              { label: 'Problems Solved', value: solvedProblems.length, total: 20, color: 'emerald' },
            ].map(({ label, value, total, color }) => (
              <div
                key={label}
                className={`flex items-center gap-3 px-5 py-3 rounded-xl bg-${color}-900/20 border border-${color}-800/40`}
              >
                <div>
                  <div className={`text-2xl font-bold text-${color}-400 font-mono`}>
                    {value}<span className="text-slate-600 text-lg">/{total}</span>
                  </div>
                  <div className="text-slate-400 text-xs">{label}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
