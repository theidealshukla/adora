import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './components/HomeScreen';
import { ImportScreen } from './components/ImportScreen';
import { PlayerSheet } from './components/PlayerSheet';
import { ScreenName, Track, PlayerState } from './types';

// Mock Data
const INITIAL_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Vine Boom Sound Effect',
    duration: '0:03',
    durationSeconds: 3,
    type: 'MP3',
    date: '2m ago',
    artGradient: 'from-indigo-500 to-purple-600',
    artIcon: 'music_note'
  },
  {
    id: '2',
    title: 'Oh No No No',
    duration: '0:15',
    durationSeconds: 15,
    type: 'MP3',
    date: '1h ago',
    artGradient: 'from-slate-700 to-slate-900', // Placeholder for image
    artIcon: 'graphic_eq'
  },
  {
    id: '3',
    title: 'Emotional Damage',
    duration: '0:05',
    durationSeconds: 5,
    type: 'OPUS',
    date: '3h ago',
    artGradient: 'from-pink-500 to-rose-500',
    artIcon: 'sentiment_very_dissatisfied'
  },
  {
    id: '4',
    title: 'Directed by Robert B. Weide',
    duration: '0:08',
    durationSeconds: 8,
    type: 'MP3',
    date: '1d ago',
    artGradient: 'from-orange-500 to-red-600',
    artIcon: 'movie'
  },
  {
    id: '5',
    title: 'Curb Your Enthusiasm',
    duration: '0:12',
    durationSeconds: 12,
    type: 'MP3',
    date: '2d ago',
    artGradient: 'from-blue-400 to-cyan-300',
    artIcon: 'audiotrack'
  }
];

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<ScreenName>(ScreenName.SPLASH);
  const [tracks, setTracks] = useState<Track[]>(INITIAL_TRACKS);
  
  // Player State
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentTrack: null,
    isPlaying: false,
    progress: 0,
    isExpanded: false
  });

  // Handle splash timeout and Shared Intents (simulated via URL params)
  useEffect(() => {
    if (activeScreen === ScreenName.SPLASH) {
      const timer = setTimeout(() => {
        // Check for share intent params
        const params = new URLSearchParams(window.location.search);
        const hasShareIntent = params.has('text') || params.has('url');
        
        setActiveScreen(hasShareIntent ? ScreenName.IMPORT : ScreenName.HOME);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [activeScreen]);

  // Track playback simulation
  useEffect(() => {
    let interval: any;
    if (playerState.isPlaying && playerState.currentTrack) {
      interval = setInterval(() => {
        setPlayerState(prev => {
          if (prev.progress >= 100) {
            return { ...prev, isPlaying: false, progress: 0 };
          }
          const step = 100 / (prev.currentTrack!.durationSeconds * 10); // Update every 100ms
          return { ...prev, progress: prev.progress + step };
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [playerState.isPlaying, playerState.currentTrack]);

  const handleTrackSelect = (track: Track) => {
    // If clicking the same track, toggle expand or play
    if (playerState.currentTrack?.id === track.id) {
        setPlayerState(prev => ({ ...prev, isExpanded: true }));
    } else {
        setPlayerState({
            currentTrack: track,
            isPlaying: true,
            progress: 0,
            isExpanded: true
        });
    }
  };

  const handlePlayPause = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPlayerState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const handleSeek = (val: number) => {
    setPlayerState(prev => ({ ...prev, progress: val }));
  };

  const handleAddTrack = (newTrack: Track) => {
    setTracks(prev => [newTrack, ...prev]);
    setActiveScreen(ScreenName.HOME);
  };

  const handleMinimizePlayer = () => {
      setPlayerState(prev => ({ ...prev, isExpanded: false }));
  };
  
  const handleDismissPlayer = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setPlayerState({
          currentTrack: null,
          isPlaying: false,
          progress: 0,
          isExpanded: false
      });
  };

  return (
    <div className="relative w-full h-full bg-background-dark font-display text-white overflow-hidden">
      
      {/* Splash Screen */}
      {activeScreen === ScreenName.SPLASH && (
        <SplashScreen />
      )}

      {/* Main App Content */}
      <div className={`w-full h-full transition-opacity duration-500 ${activeScreen === ScreenName.SPLASH ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        
        {/* Conditional Screen Rendering */}
        {activeScreen === ScreenName.HOME && (
          <HomeScreen 
            tracks={tracks}
            currentTrackId={playerState.currentTrack?.id}
            isPlaying={playerState.isPlaying}
            isPlayerVisible={!!playerState.currentTrack}
            onTrackSelect={handleTrackSelect}
            onNavigateImport={() => setActiveScreen(ScreenName.IMPORT)}
            onPlayPause={handlePlayPause}
          />
        )}

        {/* Import Overlay Screen */}
        {activeScreen === ScreenName.IMPORT && (
          <ImportScreen 
            onClose={() => setActiveScreen(ScreenName.HOME)} 
            onImport={handleAddTrack}
          />
        )}

        {/* Player Sheet */}
        {playerState.currentTrack && (
          <PlayerSheet 
            track={playerState.currentTrack}
            isPlaying={playerState.isPlaying}
            progress={playerState.progress}
            isExpanded={playerState.isExpanded}
            onClose={handleMinimizePlayer}
            onDismiss={handleDismissPlayer}
            onPlayPause={handlePlayPause}
            onSeek={handleSeek}
            onExpand={() => setPlayerState(prev => ({...prev, isExpanded: true}))}
            onMinimize={handleMinimizePlayer}
          />
        )}
      </div>

    </div>
  );
};

export default App;