# VTOM Studio

<div align="center">

<img src="frontend/public/vtom-icon.png" alt="VTOM Studio Logo" width="100" height="100" style="border-radius: 22px;" />

### Next-Gen YouTube Media Downloader

**Download YouTube videos up to 1080p · Extract high-quality MP3 audio · YouTube Music support**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)](https://nodejs.org)
[![yt-dlp](https://img.shields.io/badge/Powered_by-yt--dlp-FF0000?style=flat-square&logo=youtube)](https://github.com/yt-dlp/yt-dlp)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎬 **Video Download** | Download YouTube videos in 1080p, 720p, 480p, and 360p (MP4) |
| 🎵 **Audio Extraction** | Pull studio-quality MP3 audio at 320, 256, or 128 kbps |
| 🎵 **YouTube Music** | Paste a `music.youtube.com` URL — the UI auto-switches to audio-only mode |
| ⚡ **Instant Metadata** | Fetches title, thumbnail, duration, view count, and uploader instantly |
| 💎 **Premium UI** | Glassmorphism design with animated gradients, neon glows, and smooth transitions |
| 📱 **Responsive** | Works beautifully on desktop, tablet, and mobile |

---

## 🖼 Preview

> **Regular YouTube video** — full Video + Audio tabs

```
youtube.com/watch?v=...  →  🎬 Video found!
                             ├── Video: 1080p / 720p / 480p / 360p
                             └── Audio: 320kbps / 256kbps / 128kbps
```

> **YouTube Music URL** — audio-only mode activated automatically

```
music.youtube.com/...   →  🎵 Music found!
                             └── Audio: 320kbps / 256kbps / 128kbps
                             (video tab hidden)
```

---

## 🗂 Project Structure

```
vtom/
├── frontend/                  # React + Vite app
│   ├── public/
│   │   └── vtom-icon.svg      # Custom app icon
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx  # Smart URL input with YT Music detection
│   │   │   ├── VideoCard.jsx  # Metadata display card
│   │   │   └── FormatSelector.jsx  # Download format + quality picker
│   │   ├── App.jsx            # Main app logic & state
│   │   └── index.css          # Tailwind v4 theme + global styles
│   ├── index.html
│   └── package.json
│
└── backend/                   # Express API server
    ├── server.js              # /api/info  &  /api/download endpoints
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | ≥ 18 | [nodejs.org](https://nodejs.org) |
| yt-dlp | Latest | `brew install yt-dlp` |
| ffmpeg | Latest | `brew install ffmpeg` |

> **Why ffmpeg?** yt-dlp uses it to merge separate video and audio streams into a single MP4, and to convert audio to MP3.

---

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/vtom.git
cd vtom
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 4. Start both servers

Open **two terminal tabs**:

**Terminal 1 — Backend (port 3000)**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend (port 5173)**
```bash
cd frontend
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 API Reference

### `GET /api/info`

Fetches metadata for a given YouTube URL.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `url` | `string` | ✅ | Full YouTube or YouTube Music URL |

**Example request:**
```
GET http://localhost:3000/api/info?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

**Example response:**
```json
{
  "title": "Video Title",
  "thumbnail": "https://...",
  "duration": 212,
  "view_count": 1400000000,
  "uploader": "Channel Name",
  "formats": [...]
}
```

---

### `GET /api/download`

Streams the downloaded file directly to the browser.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `url` | `string` | ✅ | YouTube or YouTube Music URL |
| `format` | `string` | ✅ | `mp3` for audio · anything else for best MP4 video |

**Example request:**
```
GET http://localhost:3000/api/download?url=https://youtu.be/...&format=mp3
```

The file is streamed as an attachment with a `Content-Disposition` header set to the sanitized video title.

---

## 🧰 Tech Stack

### Frontend
| Package | Purpose |
|---|---|
| [React 19](https://react.dev) | UI framework |
| [Vite 7](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS with `@theme` custom tokens |
| [Axios](https://axios-http.com) | HTTP client |
| [Lucide React](https://lucide.dev) | Icon library |
| [react-hot-toast](https://react-hot-toast.com) | Toast notifications |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Conditional class merging |

### Backend
| Package | Purpose |
|---|---|
| [Express 5](https://expressjs.com) | HTTP server |
| [youtube-dl-exec](https://github.com/microlinkhq/youtube-dl-exec) | Node.js wrapper for yt-dlp |
| [cors](https://github.com/expressjs/cors) | Cross-origin request handling |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variables |

---

## 🎨 Design System

The UI is built on a custom Tailwind CSS v4 `@theme` token system:

| Token | Color | Usage |
|---|---|---|
| `primary-400/500/600` | `#a78bfa` → `#7c3aed` | Violet purple — default mode accents |
| `music-400/500` | `#fb7185` → `#f43f5e` | Rose pink — YouTube Music mode |
| `accent-teal` | `#2dd4bf` | Progress bar highlights |
| `accent-pink` | `#f472b6` | Gradient accents |
| `background-900/800` | `#030712` → `#0d1117` | Deep void backgrounds |
| `surface-800/700` | `#161b27` → `#1c2333` | Panel surfaces |

---

## ⚠️ Important Notes

- **Personal use only.** Downloading copyrighted YouTube content may violate [YouTube's Terms of Service](https://www.youtube.com/t/terms). Use this tool responsibly.
- **yt-dlp must be installed** globally on the system — the npm package `youtube-dl-exec` is only a thin wrapper.
- **ffmpeg is required** for video+audio merging and MP3 conversion.

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

Built with ❤️ using React, Vite & Tailwind CSS

</div>
