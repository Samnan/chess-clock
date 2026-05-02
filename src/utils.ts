/**
 * Format milliseconds into a display string.
 * - When >= 1 hour:  H:MM:SS
 * - When >= 1 min:   M:SS
 * - When < 1 min:    S.T (seconds with tenths)
 */
export function formatTime(ms: number): string {
  if (ms <= 0) return '0.0';

  const totalSeconds = Math.floor(ms / 1000);
  const tenths = Math.floor((ms % 1000) / 100);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  if (minutes > 0) {
    return `${minutes}:${pad(seconds)}`;
  }
  return `${seconds}.${tenths}`;
}

/**
 * Format milliseconds for the large clock display.
 * Always shows MM:SS when >= 60s, or SS.T when < 60s.
 */
export function formatClockDisplay(ms: number): { main: string; sub: string } {
  if (ms <= 0) return { main: '0:00', sub: '.0' };

  const totalSeconds = Math.floor(ms / 1000);
  const tenths = Math.floor((ms % 1000) / 100);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return {
      main: `${hours}:${pad(minutes)}:${pad(seconds)}`,
      sub: '',
    };
  }
  if (totalSeconds >= 60) {
    return {
      main: `${minutes}:${pad(seconds)}`,
      sub: '',
    };
  }
  // Under 1 minute - show tenths
  return {
    main: `${seconds}`,
    sub: `.${tenths}`,
  };
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

/**
 * Format seconds to a human-readable time control label.
 */
export function formatTimeControl(seconds: number, increment: number): string {
  const mins = Math.floor(seconds / 60);
  if (increment > 0) {
    return `${mins}|${increment}`;
  }
  return `${mins} min`;
}
