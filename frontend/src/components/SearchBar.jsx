import { Search, Loader2, Music, Youtube } from 'lucide-react';

export default function SearchBar({ url, setUrl, onSearch, isLoading }) {
  const isMusic = url.includes('music.youtube.com');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onSearch(url.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto mb-8 relative group">
      {/* Glow ring */}
      <div
        className={`absolute -inset-px rounded-3xl transition-opacity duration-500 ${isMusic ? 'opacity-100' : 'opacity-0 group-focus-within:opacity-100'}`}
        style={{
          background: isMusic
            ? 'linear-gradient(135deg, rgba(244,63,94,0.5), rgba(251,113,133,0.3))'
            : 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(244,114,182,0.3))',
          filter: 'blur(8px)',
          zIndex: -1,
        }}
      />

      <div
        className="relative flex items-center rounded-2xl border transition-all duration-300"
        style={{
          background: 'rgba(22,27,39,0.75)',
          backdropFilter: 'blur(20px)',
          borderColor: isMusic
            ? 'rgba(244,63,94,0.35)'
            : 'rgba(255,255,255,0.09)',
          boxShadow: isMusic
            ? '0 0 0 1px rgba(244,63,94,0.2), inset 0 1px 0 rgba(255,255,255,0.06)'
            : 'inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Left icon */}
        <div className="pl-5 pr-3 flex-shrink-0 transition-colors duration-300">
          {isMusic
            ? <Music className="w-5 h-5 text-music-400" />
            : <Youtube className="w-5 h-5 text-primary-400" />
          }
        </div>

        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste YouTube or YouTube Music URL..."
          required
          className="flex-1 py-4 pr-4 bg-transparent text-white placeholder-text-500 focus:outline-none text-base"
          disabled={isLoading}
        />

        <div className="p-2 pr-2 flex-shrink-0">
          <button
            type="submit"
            disabled={isLoading || !url.trim()}
            className={`${isMusic ? 'btn-music' : 'btn-primary'} py-2.5 px-6 flex items-center gap-2 text-sm rounded-xl`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Fetching...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Fetch</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* URL type hint */}
      {isMusic && (
        <p className="text-center text-xs text-music-400/80 mt-2 animate-fade-slide-up font-medium tracking-wide">
          🎵 YouTube Music detected — audio download only
        </p>
      )}
    </form>
  );
}
