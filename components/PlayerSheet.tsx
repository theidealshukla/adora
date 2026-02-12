import React, { useRef, useEffect } from 'react';
import { Track } from '../types';
import { Icon } from './Icon';

interface PlayerSheetProps {
  track: Track;
  isPlaying: boolean;
  progress: number;
  isExpanded: boolean;
  onClose: () => void;
  onDismiss: (e?: React.MouseEvent) => void;
  onPlayPause: (e?: React.MouseEvent) => void;
  onSeek: (value: number) => void;
  onExpand: () => void;
  onMinimize: () => void;
}

export const PlayerSheet: React.FC<PlayerSheetProps> = ({ 
  track, 
  isPlaying, 
  progress, 
  isExpanded, 
  onClose,
  onDismiss,
  onPlayPause,
  onSeek,
  onExpand,
  onMinimize
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);

  if (!isExpanded) {
    // Minimized Mini-Player
    return (
        <div 
          onClick={onExpand}
          className="absolute bottom-4 left-4 right-4 bg-surface-dark border border-white/10 p-2 rounded-2xl shadow-2xl flex items-center gap-3 cursor-pointer z-50 animate-slide-up backdrop-blur-md"
        >
             <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${track.artGradient} flex items-center justify-center shrink-0`}>
                 <Icon name={track.artIcon || 'music_note'} className="text-white/60" size="md" />
             </div>
             <div className="flex-1 min-w-0">
                 <h4 className="text-sm font-bold text-white truncate">{track.title}</h4>
                 <p className="text-xs text-slate-400">Now Playing</p>
             </div>
             <div className="flex items-center gap-2">
                <button 
                    onClick={(e) => { e.stopPropagation(); onPlayPause(); }}
                    className="h-10 w-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors"
                >
                    <Icon name={isPlaying ? "pause" : "play_arrow"} size="lg" />
                </button>
                <button 
                    onClick={onDismiss}
                    className="h-10 w-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                >
                    <Icon name="close" size="md" />
                </button>
             </div>
        </div>
    );
  }

  // Expanded Full Screen / Bottom Sheet
  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end pointer-events-none">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 pointer-events-auto" onClick={onMinimize}></div>
      
      {/* Bottom Sheet Container */}
      <div 
        ref={sheetRef}
        className="relative z-50 w-full h-[92vh] bg-slate-900/95 backdrop-blur-2xl rounded-t-[2.5rem] flex flex-col shadow-2xl ring-1 ring-white/10 overflow-hidden pointer-events-auto transition-transform duration-300 animate-slide-up"
      >
        {/* Decorative Glow */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Drag Handle Area */}
        <div className="w-full flex justify-center pt-5 pb-2 cursor-grab active:cursor-grabbing" onClick={onMinimize}>
          <div className="w-12 h-1.5 bg-white/20 rounded-full"></div>
        </div>

        {/* Header */}
        <div className="px-6 py-2 flex justify-between items-center text-white/60">
          <button onClick={onMinimize} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Icon name="expand_more" size="xl" />
          </button>
          <span className="text-xs font-semibold tracking-wider uppercase text-primary">Now Playing</span>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Icon name="more_horiz" size="xl" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col px-8 pt-4 pb-10">
          
          {/* Album Art */}
          <div className="flex-1 flex items-center justify-center py-6">
            <div className={`relative w-64 h-64 rounded-2xl bg-gradient-to-br ${track.artGradient} border border-white/5 shadow-2xl flex items-center justify-center overflow-hidden group`}>
               <Icon name={track.artIcon || 'music_note'} className="text-6xl text-white/90 drop-shadow-lg z-10" size="5xl" />
               <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 blur-2xl rounded-full"></div>
            </div>
          </div>

          {/* Title & Info */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2 tracking-tight line-clamp-2">{track.title}</h1>
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
              <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs">{track.type}</span>
              <span>•</span>
              <span>{track.date}</span>
            </div>
          </div>

          {/* Visualization (Simulated) */}
          <div className="h-16 flex items-center justify-center gap-1 mb-6 px-4 w-full">
            {[...Array(20)].map((_, i) => {
                 // Creating a symmetrical wave pattern centered
                 const center = 10;
                 const dist = Math.abs(i - center);
                 const height = Math.max(20, 100 - (dist * 10)); 
                 const randomOffset = isPlaying ? Math.random() * 20 - 10 : 0;
                 const finalHeight = Math.max(10, (height + randomOffset) / 2); // Scale down for pixels

                 return (
                    <div 
                        key={i} 
                        className="w-1.5 bg-primary/60 rounded-full transition-all duration-100 ease-in-out"
                        style={{ height: `${finalHeight}px`, opacity: isPlaying ? 1 : 0.5 }}
                    ></div>
                 );
            })}
          </div>

          {/* Timeline / Scrub Bar */}
          <div className="mb-8 group">
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={progress} 
              onChange={(e) => onSeek(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-0 accent-primary"
            />
            <div className="flex justify-between mt-2 text-xs font-medium text-slate-400 font-mono">
              <span className="text-white">
                  {/* Calculate current time based on progress */}
                  { track ? new Date((progress / 100) * track.durationSeconds * 1000).toISOString().substr(14, 5) : '0:00' }
              </span>
              <span>{track.duration}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-8 mb-10">
            <button className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 active:scale-95">
              <Icon name="replay_10" className="text-3xl" />
            </button>
            <button 
                onClick={onPlayPause}
                className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(37,106,244,0.4)] hover:shadow-[0_10px_40px_rgba(37,106,244,0.6)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Icon name={isPlaying ? "pause" : "play_arrow"} className="text-5xl ml-1" />
            </button>
            <button className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 active:scale-95">
              <Icon name="forward_10" className="text-3xl" />
            </button>
          </div>

          {/* Bottom Actions */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 mt-auto">
             <ActionButton icon="ios_share" label="Share" />
             <ActionButton icon="edit" label="Rename" />
             <ActionButton icon="delete_outline" label="Delete" color="text-red-400" hoverColor="hover:text-red-400" bgHover="group-hover:bg-red-500/20" borderHover="group-hover:border-red-500/30" />
          </div>

        </div>
      </div>
    </div>
  );
};

interface ActionButtonProps {
    icon: string;
    label: string;
    color?: string;
    hoverColor?: string;
    bgHover?: string;
    borderHover?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ 
    icon, 
    label, 
    color = "text-white", 
    hoverColor = "group-hover:text-white", 
    bgHover = "group-hover:bg-primary/20",
    borderHover = "group-hover:border-primary/30"
}) => {
    return (
        <button className="flex flex-col items-center gap-2 group">
            <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center transition-colors border border-white/5 ${bgHover} ${borderHover}`}>
                <Icon name={icon} className={`text-xl transition-colors ${color} ${hoverColor}`} />
            </div>
            <span className={`text-xs font-medium text-slate-400 transition-colors ${hoverColor}`}>{label}</span>
        </button>
    );
}