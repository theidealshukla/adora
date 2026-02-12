export interface Track {
  id: string;
  title: string;
  duration: string; // Display string like "0:05"
  durationSeconds: number;
  type: 'MP3' | 'OPUS';
  date: string;
  isPlaying?: boolean;
  artGradient: string; // CSS class for gradient or image URL
  artIcon?: string; // Material icon name if no image
}

export enum ScreenName {
  SPLASH = 'SPLASH',
  HOME = 'HOME',
  IMPORT = 'IMPORT',
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number; // 0 to 100
  isExpanded: boolean;
}