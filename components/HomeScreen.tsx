import React from 'react';
import { Track } from '../types';
import { Icon } from './Icon';

interface HomeScreenProps {
  tracks: Track[];
  currentTrackId?: string;
  isPlaying: boolean;
  isPlayerVisible: boolean;
  onTrackSelect: (track: Track) => void;
  onNavigateImport: () => void;
  onPlayPause: (e: React.MouseEvent) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ 
  tracks, 
  currentTrackId, 
  isPlaying, 
  isPlayerVisible,
  onTrackSelect,
  onNavigateImport,
  onPlayPause
}) => {
  return (
    <div className="flex flex-col h-full bg-background-dark relative">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-6 py-4 shrink-0 bg-background-dark z-10 sticky top-0">
        <h1 className="text-2xl font-bold tracking-tight text-primary">Adora</h1>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-slate-800 transition-colors">
            <Icon name="search" className="text-slate-300" />
          </button>
          <button className="p-2 rounded-full hover:bg-slate-800 transition-colors">
            <Icon name="settings" className="text-slate-300" />
          </button>
        </div>
      </header>

      {/* Main Content: Audio Feed */}
      <main className={`flex-1 overflow-y-auto no-scrollbar px-4 pt-2 space-y-3 relative transition-all duration-300 ${isPlayerVisible ? 'pb-40' : 'pb-32'}`}>
        {tracks.map((track) => {
          const isActive = track.id === currentTrackId;
          const isTrackPlaying = isActive && isPlaying;

          return (
            <article 
              key={track.id}
              onClick={() => onTrackSelect(track)}
              className={`p-3 rounded-xl flex items-center gap-3 shadow-sm border transition-all cursor-pointer ${isActive ? 'bg-surface-dark border-white/10' : 'bg-surface-dark border-transparent hover:border-white/5'}`}
            >
              {/* Thumbnail */}
              <div className={`h-16 w-16 rounded-lg bg-gradient-to-br ${track.artGradient} flex items-center justify-center shrink-0 relative overflow-hidden`}>
                {isActive ? (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center gap-[3px]">
                     {/* Animated Waveform */}
                     {[1, 2, 3, 4].map(i => (
                       <div 
                         key={i} 
                         className={`w-1 bg-primary rounded-full transition-all duration-300 ${isTrackPlaying ? 'animate-pulse' : 'h-2'}`}
                         style={{ height: isTrackPlaying ? `${Math.random() * 12 + 4}px` : '4px', animationDuration: `${0.5 + i * 0.1}s` }}
                       />
                     ))}
                  </div>
                ) : (
                  <Icon name={track.artIcon || 'audiotrack'} className="text-white/50" size="xl" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`text-sm font-semibold truncate ${isActive ? 'text-primary' : 'text-white'}`}>{track.title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  {isActive ? (
                    <>
                      <button 
                        onClick={onPlayPause}
                        className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
                      >
                         <Icon name={isPlaying ? "pause" : "play_arrow"} size="lg" />
                      </button>
                      <div className="h-6 flex-1 flex items-center gap-[2px] opacity-100">
                         {/* Static visualization for active track listing */}
                         <div className="w-[3px] bg-primary h-2 rounded-full"></div>
                         <div className="w-[3px] bg-primary h-4 rounded-full"></div>
                         <div className="w-[3px] bg-primary h-3 rounded-full"></div>
                         <div className="w-[3px] bg-primary/50 h-2 rounded-full"></div>
                         <div className="w-[3px] bg-slate-700 h-1 rounded-full"></div>
                         <div className="w-[3px] bg-slate-700 h-1 rounded-full"></div>
                      </div>
                      <span className="text-xs text-primary font-medium">{track.duration}</span>
                    </>
                  ) : (
                    <>
                      <button className="h-8 w-8 rounded-full bg-slate-800 text-white flex items-center justify-center hover:bg-primary transition-all group">
                         <Icon name="play_arrow" className="ml-0.5" size="lg" />
                      </button>
                      <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="w-0 h-full bg-slate-500"></div>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{track.duration}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Menu */}
              <button className="p-2 -mr-2 text-slate-400 hover:text-white transition-colors">
                <Icon name="more_vert" size="lg" />
              </button>
            </article>
          );
        })}
      </main>

      {/* FAB - Adjusted position based on player visibility */}
      <div className={`absolute right-6 z-30 transition-all duration-300 ease-in-out ${isPlayerVisible ? 'bottom-24' : 'bottom-6'}`}>
        <button 
          onClick={onNavigateImport}
          className="h-14 w-14 rounded-full bg-primary text-white shadow-xl shadow-primary/40 hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center"
        >
           <Icon name="add" className="text-3xl" />
        </button>
      </div>
      
      {/* Bottom Gradient for scrolling */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background-dark to-transparent pointer-events-none z-20"></div>
    </div>
  );
};