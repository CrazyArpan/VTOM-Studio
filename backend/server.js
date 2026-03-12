require('dotenv').config();
const express = require('express');
const cors = require('cors');
const youtubedl = require('youtube-dl-exec');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Fetch video metadata
app.get('/api/info', async (req, res) => {
  const { url } = req.query;
  
  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }

  try {
    const info = await youtubedl(url, {
      dumpSingleJson: true,
      noCheckCertificates: true,
      noWarnings: true,
      preferFreeFormats: true,
      addHeader: [
        'referer:youtube.com',
        'user-agent:Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      ]
    });

    res.json(info);
  } catch (error) {
    console.error('Error fetching video info:', error);
    res.status(500).json({ error: 'Failed to fetch video information. Ensure the URL is valid and the video is public.' });
  }
});

const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

// Download video/audio
app.get('/api/download', async (req, res) => {
  const { url, format } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const info = await youtubedl(url, { dumpSingleJson: true, noWarnings: true });
    
    let formatStr = 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best';
    let ext = 'mp4';
    let contentType = 'video/mp4';
    let extractAudio = false;
    
    if (format === 'mp3') {
      formatStr = 'bestaudio';
      ext = 'mp3';
      contentType = 'audio/mpeg';
      extractAudio = true;
    }
    
    const title = (info.title || 'video').replace(/[^a-zA-Z0-9]/g, '_');
    const fileId = crypto.randomUUID();
    const tempFilePath = path.join(__dirname, `temp_${fileId}.${ext}`);

    const ytDlpOptions = {
      format: formatStr,
      o: tempFilePath,
      noWarnings: true
    };

    if (extractAudio) {
      ytDlpOptions.extractAudio = true;
      ytDlpOptions.audioFormat = 'mp3';
      ytDlpOptions.audioQuality = 0;
    } else {
      ytDlpOptions.mergeOutputFormat = 'mp4';
    }

    console.log(`Starting download for ${url} to ${tempFilePath}`);
    await youtubedl(url, ytDlpOptions);
    console.log(`Download finished, streaming ${title}.${ext} to client`);

    res.header('Content-Disposition', `attachment; filename="${title}.${ext}"`);
    res.header('Content-Type', contentType);

    // Some versions of yt-dlp append the extension automatically if missing or change it, 
    // we should ensure we stream the correct file if it changed.
    // In our case, yt-dlp should respect tempFilePath exactly because we set it with extension,
    // and for audio it converts it in-place or replaces it.
    
    // Check if the exact file exists, or if yt-dlp changed the extension (e.g. added .mp3)
    let finalPath = tempFilePath;
    if (!fs.existsSync(tempFilePath)) {
      // maybe it's named without the explicit extraction extension or yt-dlp added one
      console.warn(`File ${tempFilePath} not found, checking directory for similar files...`);
      // We know fileId is unique, let's find it.
      const files = fs.readdirSync(__dirname);
      const matchedFile = files.find(f => f.includes(`temp_${fileId}`));
      if (matchedFile) {
        finalPath = path.join(__dirname, matchedFile);
      }
    }

    const fileStream = fs.createReadStream(finalPath);
    fileStream.pipe(res);

    fileStream.on('close', () => {
      fs.unlink(finalPath, (err) => {
        if (err) console.error('Failed to delete temp file:', err);
      });
      console.log('Stream complete, file deleted:', title);
    });

    fileStream.on('error', (err) => {
       console.error('File stream error:', err);
       if (!res.headersSent) res.status(500).end();
    });

  } catch (error) {
    console.error('Download error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to download media' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
