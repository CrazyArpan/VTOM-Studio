import { useState } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { Music, Github, Sparkles, Download } from 'lucide-react';
import SearchBar from './components/SearchBar';
import VideoCard from './components/VideoCard';
import FormatSelector from './components/FormatSelector';

const API_URL = 'http://localhost:3000/api';

function App() {
  const [url, setUrl] = useState('');
  const [videoInfo, setVideoInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fetchedUrl, setFetchedUrl] = useState('');

  // Detect if the fetched URL was from YouTube Music
  const isMusic = fetchedUrl.includes('music.youtube.com');

  const handleSearch = async (searchUrl) => {
    setIsLoading(true);
    setVideoInfo(null);
    setProgress(0);
    setFetchedUrl('');

    try {
      const response = await axios.get(`${API_URL}/info`, {
        params: { url: searchUrl }
      });
      setVideoInfo(response.data);
      setFetchedUrl(searchUrl);
      const music = searchUrl.includes('music.youtube.com');
      toast.success(music ? '🎵 Music found!' : '🎬 Video found!', {
        style: {
          background: music ? 'rgba(30,10,20,0.9)' : 'rgba(13,17,35,0.9)',
          color: '#fff',
          border: `1px solid ${music ? 'rgba(244,63,94,0.3)' : 'rgba(139,92,246,0.3)'}`,
          borderRadius: '14px',
          backdropFilter: 'blur(20px)',
        }
      });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to fetch information', {
        style: {
          background: 'rgba(20,10,10,0.9)',
          color: '#fff',
          border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: '14px',
        }
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async (format) => {
    setIsDownloading(true);
    setProgress(0);
    const toastId = toast.loading('Preparing your download...', {
      style: {
        background: 'rgba(13,17,35,0.95)',
        color: '#fff',
        border: '1px solid rgba(139,92,246,0.3)',
        borderRadius: '14px',
        backdropFilter: 'blur(20px)',
      }
    });

    try {
      const progressInterval = setInterval(() => {
        setProgress(p => p >= 90 ? p : p + Math.random() * 12);
      }, 600);

      const downloadUrl = `${API_URL}/download?url=${encodeURIComponent(fetchedUrl || url)}&format=${encodeURIComponent(format)}`;

      const response = await axios({ url: downloadUrl, method: 'GET', responseType: 'blob' });

      clearInterval(progressInterval);
      setProgress(100);

      const disposition = response.headers['content-disposition'];
      let filename = 'download';
      if (disposition && disposition.includes('filename="')) {
        filename = disposition.split('filename="')[1].split('"')[0];
      } else {
        const ext = format === 'mp3' ? 'mp3' : 'mp4';
        filename = `${videoInfo?.title?.replace(/[^a-zA-Z0-9]/g, '_') || 'media'}.${ext}`;
      }

      const href = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = href;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(href);

      toast.success('Download complete! 🎉', {
        id: toastId,
        style: {
          background: 'rgba(5,25,15,0.95)',
          color: '#fff',
          border: '1px solid rgba(52,211,153,0.35)',
          borderRadius: '14px',
          backdropFilter: 'blur(20px)',
        }
      });

      setTimeout(() => setProgress(0), 2500);
    } catch (error) {
      toast.error('Download failed. Please try again.', { id: toastId });
      console.error(error);
      setProgress(0);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen text-text-100 font-sans relative flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute top-[-15%] left-[-5%] w-[55vw] h-[55vw] rounded-full animate-pulse-glow"
          style={{ background: 'radial-gradient(circle, rgba(109,40,217,0.25) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full animate-pulse-glow"
          style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.12) 0%, transparent 70%)', animationDelay: '3s' }}
        />
        <div
          className="absolute top-[45%] left-[55%] w-[35vw] h-[35vw] rounded-full animate-pulse-glow"
          style={{ background: 'radial-gradient(circle, rgba(244,114,182,0.1) 0%, transparent 70%)', animationDelay: '6s' }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <Toaster position="top-center" toastOptions={{ duration: 4000 }} />

      {/* Header */}
      <header
        className="w-full sticky top-0 z-50 border-b"
        style={{
          background: 'rgba(3,7,18,0.75)',
          backdropFilter: 'blur(24px)',
          borderColor: 'rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 duration-300"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #f472b6)' }}
            >
              <img src="/vtom-icon.svg" alt="VTOM" className="w-7 h-7" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">VTOM</span>
              <span className="gradient-text text-lg font-extrabold tracking-tight"> Studio</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: '#a78bfa' }}
            >
              <Sparkles className="w-3 h-3" />
              Premium Downloader
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl text-text-400 hover:text-white transition-all duration-300 hover:bg-white/8"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <Github className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-14 flex flex-col items-center relative z-10">

        {/* Hero */}
        <div className="text-center mb-12 animate-float">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: 'rgba(139,92,246,0.1)',
              border: '1px solid rgba(139,92,246,0.25)',
              color: '#a78bfa',
              boxShadow: '0 0 20px -5px rgba(139,92,246,0.4)',
            }}
          >
            <Sparkles className="w-3 h-3" />
            Next-Gen Media Downloader
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-5 tracking-tight leading-[1.05]">
            Download{' '}
            <span className="gradient-text">Any Media</span>
            <br />
            <span className="text-text-300 font-light text-4xl md:text-5xl">Instantly & Free</span>
          </h1>

          <p className="text-base md:text-lg text-text-400 max-w-xl mx-auto leading-relaxed font-light">
            Extract YouTube videos in up to 1080p or rip crystal-clear audio. Just paste, fetch, and download.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar
          url={url}
          setUrl={setUrl}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {/* Progress bar */}
        {progress > 0 && (
          <div
            className="w-full max-w-3xl mb-8 p-5 rounded-2xl animate-scale-in"
            style={{
              background: 'rgba(13,17,35,0.8)',
              border: '1px solid rgba(139,92,246,0.2)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Download className="w-4 h-4 text-primary-400 animate-bounce" />
                Downloading...
              </div>
              <span className="text-sm font-bold gradient-text">{Math.round(progress)}%</span>
            </div>
            <div
              className="w-full rounded-full h-2 overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              <div
                className="h-full rounded-full relative overflow-hidden transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #7c3aed, #f472b6, #2dd4bf)',
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                    animation: 'shimmer 1.5s infinite',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {videoInfo && (
          <div className="w-full flex flex-col gap-5">
            <VideoCard info={videoInfo} isMusic={isMusic} />
            <FormatSelector
              formats={videoInfo.formats}
              onDownload={handleDownload}
              isDownloading={isDownloading}
              isMusic={isMusic}
            />
          </div>
        )}

        {/* Empty state */}
        {!videoInfo && !isLoading && progress === 0 && (
          <div
            className="mt-4 p-10 rounded-3xl border-dashed border-2 flex flex-col items-center gap-5 w-full max-w-xl mx-auto animate-fade-slide-up"
            style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(22,27,39,0.2)' }}
          >
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-2xl"
                style={{ background: 'rgba(139,92,246,0.2)' }}
              />
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10 shadow-xl"
                style={{
                  background: 'rgba(22,27,39,0.8)',
                  border: '1px solid rgba(139,92,246,0.2)',
                }}
              >
                <img src="/vtom-icon.svg" alt="VTOM" className="w-9 h-9" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white mb-1">Ready to download</h3>
              <p className="text-sm text-text-500 max-w-xs">
                Paste any YouTube or YouTube Music link above to get started.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-text-500">
              <span className="flex items-center gap-1"><img src="/vtom-icon.svg" alt="" className="w-3.5 h-3.5" /> Videos up to 1080p</span>
              <span className="opacity-30">|</span>
              <span className="flex items-center gap-1"><Music className="w-3.5 h-3.5 text-music-400" /> Music (MP3)</span>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className="w-full py-6 mt-auto text-center relative z-10 border-t"
        style={{ borderColor: 'rgba(255,255,255,0.05)', background: 'rgba(3,7,18,0.5)', backdropFilter: 'blur(20px)' }}
      >
        <p className="text-xs text-text-500 font-medium">
          Built with React, Vite &amp; Tailwind CSS v4 · VTOM Studio
        </p>
      </footer>
    </div>
  );
}

export default App;
