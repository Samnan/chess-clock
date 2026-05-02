// Time control presets
export interface TimeControl {
  id: string;
  name: string;
  label: string;
  timeInSeconds: number;    // Initial time per player in seconds
  incrementInSeconds: number; // Fischer increment per move in seconds
}

// Player identifier
export type Player = 'player1' | 'player2';

// Game states
export type GameStatus = 'idle' | 'running' | 'paused' | 'finished';

// Player state
export interface PlayerState {
  timeRemainingMs: number;  // Remaining time in milliseconds
  moves: number;            // Number of moves made
}

// Full game state
export interface GameState {
  status: GameStatus;
  activePlayer: Player | null;
  player1: PlayerState;
  player2: PlayerState;
  timeControl: TimeControl;
}

// Settings
export interface AppSettings {
  soundEnabled: boolean;
  hapticEnabled: boolean;
  showMoveCount: boolean;
}
