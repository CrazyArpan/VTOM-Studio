import { useState } from 'react';
import { Download, Video, Music, Zap } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const VIDEO_OPTIONS = [
  { label: '1080p Full HD', sub: 'Best Quality', icon: <Zap className="w-4 h-4" />, quality: 'best' },
  { label: '720p HD', sub: 'High Quality', icon: <Video className="w-4 h-4" />, quality: 'best' },
  { label: '480p SD', sub: 'Standard', icon: <Video className="w-4 h-4" />, quality: 'best' },
  { label: '360p', sub: 'Small File', icon: <Video className="w-4 h-4" />, quality: 'best' },
];

const AUDIO_OPTIONS = [
  { label: '320 kbps', sub: 'Studio Quality', icon: <Zap className="w-4 h-4" />, quality: 'mp3' },
  { label: '256 kbps', sub: 'High Quality', icon: <Music className="w-4 h-4" />, quality: 'mp3' },
  { label: '128 kbps', sub: 'Standard', icon: <Music className="w-4 h-4" />, quality: 'mp3' },
];

export default function FormatSelector({ formats, onDownload, isDownloading, isMusic }) {
  // For YT Music URLs, default to audio and skip the tab entirely
  const [activeTab, setActiveTab] = useState(isMusic ? 'audio' : 'video');
  const options = activeTab === 'video' ? VIDEO_OPTIONS : AUDIO_OPTIONS;

  const isAudioTab = activeTab === 'audio';
  const accentColor = isMusic || isAudioTab ? 'text-music-400' : 'text-primary-400';

  return (
    <div
      className={isMusic ? 'glass-panel-music p-6 animate-scale-in' : 'glass-panel p-6 animate-scale-in'}
      style={{ animationDelay: '100ms' }}
    >
      {/* Top highlight line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: isMusic || isAudioTab
            ? 'linear-gradient(90deg, transparent, rgba(244,63,94,0.5), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)',
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-white">
            {isMusic ? 'Audio Download' : 'Choose Format'}
          </h3>
          <p className="text-xs text-text-400 mt-0.5">
            {isMusic ? 'Extract audio in highest available quality' : 'Select your preferred quality'}
          </p>
        </div>
        {isMusic && (
          <span className="badge badge-music flex items-center gap-1">
            <Music className="w-3 h-3" /> Music Mode
          </span>
        )}
      </div>

      {/* Tab switcher — only shown for regular YouTube videos */}
      {!isMusic && (
        <div
          className="flex w-full rounded-xl p-1 mb-5"
          style={{ background: 'rgba(22,27,39,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {['video', 'audio'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
                activeTab === tab
                  ? tab === 'audio'
                    ? 'bg-gradient-to-r from-music-600 to-music-500 text-white shadow-lg shadow-music-500/20'
                    : 'bg-gradient-to-r from-primary-700 to-primary-500 text-white shadow-lg shadow-primary-500/20'
                  : 'text-text-400 hover:text-white'
              )}
            >
              {tab === 'video' ? <Video className="w-4 h-4" /> : <Music className="w-4 h-4" />}
              {tab === 'video' ? 'Video MP4' : 'Audio MP3'}
            </button>
          ))}
        </div>
      )}

      {/* Options grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((option, idx) => (
          <button
            key={idx}
            disabled={isDownloading}
            onClick={() => onDownload(option.quality)}
            className="group relative overflow-hidden rounded-xl p-4 flex items-center justify-between transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed text-left"
            style={{
              background: 'rgba(22,27,39,0.6)',
              border: isMusic || isAudioTab
                ? '1px solid rgba(244,63,94,0.1)'
                : '1px solid rgba(255,255,255,0.06)',
            }}
            onMouseEnter={(e) => {
              if (!isDownloading) {
                e.currentTarget.style.borderColor = isMusic || isAudioTab
                  ? 'rgba(244,63,94,0.4)'
                  : 'rgba(139,92,246,0.4)';
                e.currentTarget.style.background = isMusic || isAudioTab
                  ? 'rgba(244,63,94,0.06)'
                  : 'rgba(139,92,246,0.06)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = isMusic || isAudioTab
                  ? '0 8px 24px -4px rgba(244,63,94,0.15)'
                  : '0 8px 24px -4px rgba(139,92,246,0.15)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = isMusic || isAudioTab
                ? 'rgba(244,63,94,0.1)'
                : 'rgba(255,255,255,0.06)';
              e.currentTarget.style.background = 'rgba(22,27,39,0.6)';
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            {/* Icon */}
            <div className="flex items-center gap-3">
              <div
                className="p-2.5 rounded-lg transition-all duration-300"
                style={{
                  background: isMusic || isAudioTab
                    ? 'rgba(244,63,94,0.1)'
                    : 'rgba(139,92,246,0.1)',
                  color: isMusic || isAudioTab ? '#fb7185' : '#a78bfa',
                }}
              >
                {option.icon}
              </div>
              <div>
                <div className="font-semibold text-white text-sm">{option.label}</div>
                <div className="text-xs text-text-500 mt-0.5">
                  {isAudioTab || isMusic ? 'MP3 Format' : 'MP4 Format'} · {option.sub}
                </div>
              </div>
            </div>

            {/* Download arrow */}
            <div
              className="p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-3 group-hover:translate-x-0"
              style={{
                background: isMusic || isAudioTab
                  ? 'rgba(244,63,94,0.15)'
                  : 'rgba(139,92,246,0.15)',
                color: isMusic || isAudioTab ? '#fb7185' : '#a78bfa',
              }}
            >
              <Download className="w-3.5 h-3.5" />
            </div>

            {/* Shimmer on hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/3 to-transparent pointer-events-none" />
          </button>
        ))}
      </div>

      {isDownloading && (
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-text-400">
          <div className="w-4 h-4 rounded-full border-2 border-primary-500/30 border-t-primary-500 animate-spin" />
          Preparing your download...
        </div>
      )}
    </div>
  );
}
