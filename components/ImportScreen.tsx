import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { Track } from '../types';

interface ImportScreenProps {
  onClose: () => void;
  onImport: (track: Track) => void;
}

export const ImportScreen: React.FC<ImportScreenProps> = ({ onClose, onImport }) => {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'ANALYZING' | 'EXTRACTING' | 'DOWNLOADING' | 'DONE'>('IDLE');
  const [progress, setProgress] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState<'MP3' | 'OPUS'>('MP3');
  const [sourceType, setSourceType] = useState<'INSTA' | 'YT' | 'UNKNOWN'>('UNKNOWN');
  const [pasteError, setPasteError] = useState(false);

  // Check for auto-paste from Share Intent (URL Params)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedText = params.get('text') || params.get('url');
    if (sharedText) {
      // Basic regex to extract URL from shared text that might contain other text
      const urlMatch = sharedText.match(/(https?:\/\/[^\s]+)/g);
      if (urlMatch && urlMatch[0]) {
        setUrl(urlMatch[0]);
      } else {
        setUrl(sharedText);
      }
    }
  }, []);

  // Update source icon based on URL
  useEffect(() => {
    if (url.includes('instagram.com')) setSourceType('INSTA');
    else if (url.includes('youtube.com') || url.includes('youtu.be')) setSourceType('YT');
    else setSourceType('UNKNOWN');
  }, [url]);

  const handlePaste = async () => {
    setPasteError(false);
    try {
      // Check if API is available
      if (!navigator.clipboard || !navigator.clipboard.readText) {
         throw new Error('Clipboard API unavailable');
      }
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error('Failed to read clipboard', err);
      setPasteError(true);
      setTimeout(() => setPasteError(false), 4000);
    }
  };

  const handleExtract = async () => {
    if (!url) return;
    setStatus('ANALYZING');
    setProgress(10);

    try {
        const API_URL = '/api/extract';

        setStatus('EXTRACTING');
        setProgress(30);

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: url })
        });

        if (!response.ok) {
            throw new Error('Conversion failed');
        }

        setStatus('DOWNLOADING');
        setProgress(70);

        // Get the real audio file blob
        const blob = await response.blob();
        
        // Extract filename from content-disposition header if available
        const contentDisposition = response.headers.get('content-disposition');
        let filename = `adora_audio_${Date.now()}.mp3`;
        if (contentDisposition) {
            const match = contentDisposition.match(/filename="?([^";\n]+)"?/);
            if (match && match[1]) {
                filename = match[1];
            }
        }
        
        // Create a download link
        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        link.remove();
        window.URL.revokeObjectURL(downloadUrl);

        setStatus('DONE');
        setProgress(100);

        // Add to library
        const newTrack: Track = {
            id: Date.now().toString(),
            title: sourceType === 'INSTA' ? 'Instagram Reel Audio' : (sourceType === 'YT' ? 'YouTube Audio' : 'Extracted Audio'),
            duration: '0:15',
            durationSeconds: 15,
            type: selectedFormat,
            date: 'Just now',
            artGradient: sourceType === 'INSTA' ? 'from-pink-500 to-orange-500' : (sourceType === 'YT' ? 'from-red-600 to-red-800' : 'from-green-500 to-emerald-600'),
            artIcon: sourceType === 'INSTA' ? 'movie' : (sourceType === 'YT' ? 'play_circle' : 'link')
        };
        
        setTimeout(() => {
            onImport(newTrack);
        }, 800);

    } catch (error) {
        console.error(error);
        alert("Failed to extract audio. Make sure the link is valid and public.");
        setStatus('IDLE');
        setProgress(0);
    }
  };

  const getStatusText = () => {
      switch(status) {
          case 'ANALYZING': return 'Analyzing Link...';
          case 'EXTRACTING': return 'Extracting Audio Stream...';
          case 'DOWNLOADING': return 'Saving to /Internal Storage/Adora/...';
          case 'DONE': return 'Download Complete!';
          default: return 'Processing...';
      }
  };

  return (
    <div className="absolute inset-0 z-40 bg-background-dark flex flex-col animate-slide-up">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-6 pt-12 z-10">
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-gray-300 hover:bg-slate-700 transition-colors"
        >
          <Icon name="close" size="lg" />
        </button>
        <h1 className="text-lg font-bold tracking-tight">New Drop</h1>
        <div className="w-10"></div> 
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col px-6 pt-4 relative z-0">
        {/* Hero / Illustration Area */}
        <div className="flex flex-col items-center justify-center py-8">
          <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-[0_0_20px_rgba(37,106,244,0.5)] mb-6 relative group transition-colors duration-500
              ${sourceType === 'INSTA' ? 'from-pink-500 to-orange-500' : (sourceType === 'YT' ? 'from-red-600 to-red-800' : 'from-primary to-purple-600')}
          `}>
            <Icon 
                name={sourceType === 'INSTA' ? 'movie' : (sourceType === 'YT' ? 'play_circle' : 'link')} 
                className="text-4xl text-white transform group-hover:scale-110 transition-transform duration-300" 
            />
            <div className={`absolute inset-0 blur-xl opacity-40 rounded-full -z-10 bg-inherit`}></div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-2">Import Audio</h2>
          <p className="text-center text-gray-400 text-sm max-w-[280px]">
             Paste a link from Instagram or YouTube to extract and download the audio locally.
          </p>
        </div>

        {/* Input Section */}
        <div className="mt-4 space-y-6">
          {/* URL Input Field */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Icon name="link" className="text-gray-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="block w-full pl-12 pr-24 py-5 bg-slate-800/50 border border-slate-700 rounded-2xl text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm text-white" 
              placeholder="Paste Instagram or YouTube link" 
              type="text"
            />
            <button 
              onClick={handlePaste}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-700 hover:bg-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg text-gray-300 transition-colors flex items-center gap-1"
            >
              <Icon name="content_paste" className="text-[14px]" />
              Paste
            </button>
          </div>

          {/* Error Message for Paste */}
          {pasteError && (
             <div className="flex items-center gap-2 text-red-400 text-xs px-2 animate-pulse">
                <Icon name="error_outline" className="text-sm" />
                <span>Clipboard blocked. Please paste manually.</span>
             </div>
          )}

          {/* Format Selector */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Audio Format</label>
            <div className="grid grid-cols-2 p-1.5 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <button 
                onClick={() => setSelectedFormat('MP3')}
                className={`relative flex items-center justify-center py-3 rounded-lg text-sm font-semibold transition-all ${selectedFormat === 'MP3' ? 'bg-primary text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'}`}
              >
                <Icon name="music_note" className="text-base mr-1.5" />
                MP3
                {selectedFormat === 'MP3' && <span className="absolute right-2 top-2 w-1.5 h-1.5 bg-green-400 rounded-full shadow-[0_0_5px_rgba(74,222,128,0.8)]"></span>}
              </button>
              <button 
                onClick={() => setSelectedFormat('OPUS')}
                className={`relative flex items-center justify-center py-3 rounded-lg text-sm font-medium transition-all ${selectedFormat === 'OPUS' ? 'bg-primary text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'}`}
              >
                <Icon name="graphic_eq" className="text-base mr-1.5" />
                OPUS
                 {selectedFormat === 'OPUS' && <span className="absolute right-2 top-2 w-1.5 h-1.5 bg-green-400 rounded-full shadow-[0_0_5px_rgba(74,222,128,0.8)]"></span>}
              </button>
            </div>
            <p className="text-[11px] text-gray-400 px-2">
              MP3 is best for compatibility. OPUS is higher quality at smaller sizes.
            </p>
          </div>
        </div>

        <div className="flex-1"></div> 

        {/* CTA Section */}
        <div className="pb-8 pt-4">
          <button 
            onClick={handleExtract}
            disabled={!url || status !== 'IDLE'}
            className={`group relative w-full flex items-center justify-center py-5 bg-primary hover:bg-blue-600 active:scale-[0.98] transition-all duration-200 rounded-2xl text-white font-bold text-lg shadow-[0_0_20px_rgba(37,106,244,0.5)] overflow-hidden ${(!url || status !== 'IDLE') ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <Icon name="download" className="mr-2" />
            {status === 'IDLE' ? 'Extract & Download' : 'Processing...'}
          </button>
        </div>
      </main>

      {/* Loading Overlay/Toast */}
      {status !== 'IDLE' && (
        <div className="absolute bottom-6 left-6 right-6 z-50 pointer-events-none">
          <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-xl p-4 shadow-2xl flex items-center gap-4 animate-slide-up">
            <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center bg-slate-800 rounded-lg">
                {status === 'DONE' ? (
                     <Icon name="check" className="text-green-400" size="lg" />
                ) : (
                     <svg className="animate-spin h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor"></path>
                    </svg>
                )}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-white truncate">{getStatusText()}</h4>
              <div className="w-full bg-slate-700 rounded-full h-1.5 mt-2 overflow-hidden">
                <div 
                    className="bg-primary h-1.5 rounded-full transition-all duration-500 ease-out" 
                    style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};