import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, ChevronRight } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { TopicTabs } from '../components/topic/TopicTabs';
import { getTopicBySlug } from '../data/registry';

const DIFFICULTY_COLORS = {
  Beginner: 'bg-emerald-900/40 text-emerald-400 border-emerald-800',
  Intermediate: 'bg-amber-900/40 text-amber-400 border-amber-800',
  Advanced: 'bg-red-900/40 text-red-400 border-red-800',
};

export function TopicPage() {
  const { categorySlug, topicSlug } = useParams<{ categorySlug: string; topicSlug: string }>();
  const topic = getTopicBySlug(topicSlug ?? '');

  if (!topic) {
    return (
      <PageWrapper>
        <div className="text-center py-20 text-slate-400">
          <p className="text-xl mb-4">Topic not found</p>
          <Link to="/" className="text-indigo-400 hover:text-indigo-300">← Back to Topics</Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-slate-300 transition-colors">Topics</Link>
          <ChevronRight size={14} />
          <span className="text-slate-400 capitalize">{categorySlug?.replace('-', ' ')}</span>
          <ChevronRight size={14} />
          <span className="text-slate-300">{topic.title}</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-bold text-white">{topic.title}</h1>
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full border ${DIFFICULTY_COLORS[topic.difficulty]}`}
              >
                {topic.difficulty}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                <Clock size={14} />
                Time: <span className="text-slate-300 font-mono ml-1">{topic.timeComplexity.worst}</span>
              </div>
              <div className="text-slate-400 text-sm">
                Space: <span className="text-slate-300 font-mono">{topic.spaceComplexity}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
              {topic.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 text-xs font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors text-sm self-start"
          >
            <ArrowLeft size={15} />
            All Topics
          </Link>
        </div>

        {/* Tabs */}
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6">
          <TopicTabs topic={topic} />
        </div>
      </div>
    </PageWrapper>
  );
}
