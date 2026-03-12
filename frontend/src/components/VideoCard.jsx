import { Clock, Eye, Music, Video as VideoIcon } from 'lucide-react';

export default function VideoCard({ info, isMusic }) {
  if (!info) return null;

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const formatViews = (views) => {
    if (!views) return null;
    if (views >= 1_000_000_000) return `${(views / 1_000_000_000).toFixed(1)}B plays`;
    if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1)}M plays`;
    if (views >= 1_000) return `${(views / 1_000).toFixed(1)}K plays`;
    return `${views} plays`;
  };

  const panelClass = isMusic ? 'glass-panel-music' : 'glass-panel';
  const accentColor = isMusic ? 'text-music-400' : 'text-primary-400';
  const badgeClass = isMusic ? 'badge badge-music' : 'badge badge-primary';

  return (
    <div
      className={`${panelClass} p-5 md:p-6 animate-scale-in`}
      style={{ animationDelay: '0ms' }}
    >
      {/* Subtle inner glow at top */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: isMusic
            ? 'linear-gradient(90deg, transparent, rgba(244,63,94,0.4), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)',
        }}
      />

      <div className="flex flex-col sm:flex-row gap-5 items-start">
        {/* Thumbnail */}
        <div className="relative w-full sm:w-48 flex-shrink-0 rounded-xl overflow-hidden group shadow-2xl">
          <div className="aspect-video sm:aspect-square relative">
            <img
              src={info.thumbnail}
              alt={info.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Duration badge */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-medium">
              <Clock className="w-3 h-3 opacity-70" />
              {formatDuration(info.duration)}
            </div>

            {/* Media type badge */}
            <div className={`absolute top-2 left-2 ${badgeClass} flex items-center gap-1`}>
              {isMusic
                ? <><Music className="w-3 h-3" />Music</>
                : <><VideoIcon className="w-3 h-3" />Video</>
              }
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-1">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-white mb-2 line-clamp-2 leading-snug">
              {info.title}
            </h2>
            <p className={`text-sm font-medium mb-3 ${accentColor}`}>
              {info.uploader || info.channel || 'Unknown Artist'}
            </p>

            <div className="flex flex-wrap gap-2">
              {formatViews(info.view_count) && (
                <div className="flex items-center gap-1.5 text-xs text-text-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  <Eye className="w-3.5 h-3.5" />
                  {formatViews(info.view_count)}
                </div>
              )}
              {info.duration && (
                <div className="flex items-center gap-1.5 text-xs text-text-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDuration(info.duration)}
                </div>
              )}
              {info.upload_date && (
                <div className="text-xs text-text-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  {info.upload_date.slice(0, 4)}
                </div>
              )}
            </div>
          </div>

          {isMusic && (
            <p className="text-xs text-music-400/70 mt-4 flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5" />
              Audio extraction available — best quality MP3
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
