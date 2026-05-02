import { TimeControl, AppSettings } from './types';

// Time control presets
export const TIME_CONTROLS: TimeControl[] = [
  { id: 'bullet-1', name: 'Bullet', label: '1 min', timeInSeconds: 60, incrementInSeconds: 0 },
  { id: 'bullet-1+1', name: 'Bullet', label: '1|1', timeInSeconds: 60, incrementInSeconds: 1 },
  { id: 'bullet-2+1', name: 'Bullet', label: '2|1', timeInSeconds: 120, incrementInSeconds: 1 },
  { id: 'blitz-3', name: 'Blitz', label: '3 min', timeInSeconds: 180, incrementInSeconds: 0 },
  { id: 'blitz-3+2', name: 'Blitz', label: '3|2', timeInSeconds: 180, incrementInSeconds: 2 },
  { id: 'blitz-5', name: 'Blitz', label: '5 min', timeInSeconds: 300, incrementInSeconds: 0 },
  { id: 'blitz-5+3', name: 'Blitz', label: '5|3', timeInSeconds: 300, incrementInSeconds: 3 },
  { id: 'rapid-10', name: 'Rapid', label: '10 min', timeInSeconds: 600, incrementInSeconds: 0 },
  { id: 'rapid-10+5', name: 'Rapid', label: '10|5', timeInSeconds: 600, incrementInSeconds: 5 },
  { id: 'rapid-15+10', name: 'Rapid', label: '15|10', timeInSeconds: 900, incrementInSeconds: 10 },
  { id: 'classical', name: 'Classical', label: '30 min', timeInSeconds: 1800, incrementInSeconds: 0 },
  { id: 'classical+', name: 'Classical', label: '30|20', timeInSeconds: 1800, incrementInSeconds: 20 },
  { id: 'custom', name: 'Custom', label: 'Custom', timeInSeconds: 300, incrementInSeconds: 0 },
];

// Dark theme color palette
export const COLORS = {
  // Backgrounds
  bg: '#0D0D0F',
  bgCard: '#16161A',
  bgElevated: '#1E1E24',
  bgModal: '#1A1A20',

  // Player colors
  player1Active: '#e75cbbff',    // Purple
  player1Glow: '#fe9be9ff',
  player2Active: '#00B894',    // Teal
  player2Glow: '#55EFC4',

  // Inactive / dimmed
  inactive: '#2D2D35',
  inactiveText: '#5A5A6E',

  // Text
  textPrimary: '#F0F0F5',
  textSecondary: '#8E8EA0',
  textMuted: '#5A5A6E',

  // Accent / UI
  accent: '#6C5CE7',
  accentLight: '#A29BFE',
  danger: '#FF6B6B',
  dangerGlow: '#FF8787',
  warning: '#FDCB6E',

  // Borders
  border: '#2A2A35',
  borderLight: '#3A3A48',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
};

// Timer update interval in ms
export const TIMER_INTERVAL = 50;

// Low time warning threshold in ms
export const LOW_TIME_THRESHOLD = 30000; // 30 seconds
export const CRITICAL_TIME_THRESHOLD = 10000; // 10 seconds

// Default settings
export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  hapticEnabled: true,
  showMoveCount: true,
};

// Default time control (5 min blitz)
export const DEFAULT_TIME_CONTROL = TIME_CONTROLS[5]; // 5 min
