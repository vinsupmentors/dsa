import { useState } from 'react';
import YouTube from 'react-youtube';
import { PlayCircle, ExternalLink, Clock } from 'lucide-react';
import type { YouTubeVideo } from '../../types/topic.types';

interface Props {
  videos: YouTubeVideo[];
}

export function VideoPanel({ videos }: Props) {
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(
    videos.length > 0 ? videos[0] : null
  );

  if (videos.length === 0) {
    return (
      <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center text-slate-400">
        No videos curated for this topic yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Active player */}
      {activeVideo && (
        <div className="space-y-3">
          <div className="rounded-xl overflow-hidden bg-black aspect-video">
            <YouTube
              videoId={activeVideo.videoId}
              opts={{
                width: '100%',
                height: '100%',
                playerVars: {
                  autoplay: 0,
                  modestbranding: 1,
                  rel: 0,
                  host: 'https://www.youtube-nocookie.com',
                },
              }}
              className="w-full h-full"
              iframeClassName="w-full h-full"
            />
          </div>
          <div>
            <h3 className="text-white font-semibold">{activeVideo.title}</h3>
            <p className="text-slate-400 text-sm mt-1">{activeVideo.description}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-slate-500 text-xs">{activeVideo.channelName}</span>
              <div className="flex items-center gap-1 text-slate-500 text-xs">
                <Clock size={11} />
                {activeVideo.duration}
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 text-xs transition-colors"
              >
                <ExternalLink size={11} />
                Open in YouTube
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Playlist */}
      <div className="space-y-2">
        <h4 className="text-slate-400 text-xs font-medium uppercase tracking-wider">
          Curated Videos ({videos.length})
        </h4>
        <div className="space-y-2">
          {videos.map((video) => (
            <button
              key={video.videoId}
              onClick={() => setActiveVideo(video)}
              className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border transition-all ${
                activeVideo?.videoId === video.videoId
                  ? 'bg-indigo-900/30 border-indigo-700'
                  : 'bg-slate-800 border-slate-700 hover:bg-slate-750 hover:border-slate-600'
              }`}
            >
              {/* Thumbnail */}
              <div className="relative w-20 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-slate-700">
                <img
                  src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                {activeVideo?.videoId !== video.videoId && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <PlayCircle size={20} className="text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{video.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-slate-500 text-xs truncate">{video.channelName}</span>
                  <div className="flex items-center gap-1 text-slate-600 text-xs flex-shrink-0">
                    <Clock size={10} />
                    {video.duration}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
