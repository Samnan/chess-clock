import { useState, useRef, useCallback, useEffect } from 'react';
import { GameState, GameStatus, Player, TimeControl, AppSettings } from './types';
import { TIMER_INTERVAL, DEFAULT_TIME_CONTROL, DEFAULT_SETTINGS } from './constants';
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';

function createInitialState(tc: TimeControl): GameState {
  const timeMs = tc.timeInSeconds * 1000;
  return {
    status: 'idle',
    activePlayer: null,
    player1: { timeRemainingMs: timeMs, moves: 0 },
    player2: { timeRemainingMs: timeMs, moves: 0 },
    timeControl: tc,
  };
}

export function useChessClock() {
  const [game, setGame] = useState<GameState>(createInitialState(DEFAULT_TIME_CONTROL));
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastTickRef = useRef<number>(0);
  const soundsRef = useRef<{ click?: Audio.Sound; timeout?: Audio.Sound }>({});

  useEffect(() => {
    async function loadSounds() {
      try {
        const { sound: click } = await Audio.Sound.createAsync(
          require('../assets/click.wav')
        );
        const { sound: timeout } = await Audio.Sound.createAsync(
          require('../assets/timeout.wav')
        );
        soundsRef.current = { click, timeout };
      } catch (e) {
        console.error("Failed to load sounds", e);
      }
    }
    loadSounds();

    return () => {
      soundsRef.current.click?.unloadAsync();
      soundsRef.current.timeout?.unloadAsync();
    };
  }, []);

  // Stop the interval timer
  const stopTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start the interval timer
  const startTimer = useCallback(() => {
    stopTimer();
    lastTickRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastTickRef.current;
      lastTickRef.current = now;

      setGame((prev) => {
        if (prev.status !== 'running' || !prev.activePlayer) return prev;

        const playerKey = prev.activePlayer;
        const currentTime = prev[playerKey].timeRemainingMs - elapsed;

        if (currentTime <= 0) {
          // Time's up - game over
          return {
            ...prev,
            status: 'finished',
            [playerKey]: {
              ...prev[playerKey],
              timeRemainingMs: 0,
            },
          };
        }

        return {
          ...prev,
          [playerKey]: {
            ...prev[playerKey],
            timeRemainingMs: currentTime,
          },
        };
      });
    }, TIMER_INTERVAL);
  }, [stopTimer]);

  // Stop timer when game finishes
  useEffect(() => {
    if (game.status === 'finished') {
      stopTimer();
      if (settings.hapticEnabled) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      if (settings.soundEnabled && soundsRef.current.timeout) {
        soundsRef.current.timeout.replayAsync();
      }
    }
  }, [game.status, stopTimer, settings.hapticEnabled, settings.soundEnabled]);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  // Player taps their clock (end of their turn)
  const pressClock = useCallback(
    (player: Player) => {
      if (settings.hapticEnabled) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
      if (settings.soundEnabled && soundsRef.current.click) {
        soundsRef.current.click.replayAsync();
      }

      setGame((prev) => {
        // Can't press if game is finished
        if (prev.status === 'finished') return prev;

        const otherPlayer: Player = player === 'player1' ? 'player2' : 'player1';

        // First move of the game
        if (prev.status === 'idle') {
          // Player1 (bottom) taps to start Player2's clock, meaning Player1 made first move
          // Or Player2 (top) taps to start Player1's clock
          return {
            ...prev,
            status: 'running',
            activePlayer: otherPlayer,
            [player]: {
              ...prev[player],
              moves: prev[player].moves + 1,
            },
          };
        }

        // Can only press if it's your turn
        if (prev.activePlayer !== player) return prev;

        // Apply Fischer increment
        const increment = prev.timeControl.incrementInSeconds * 1000;

        return {
          ...prev,
          activePlayer: otherPlayer,
          [player]: {
            ...prev[player],
            timeRemainingMs: prev[player].timeRemainingMs + increment,
            moves: prev[player].moves + 1,
          },
        };
      });
    },
    [settings.hapticEnabled, settings.soundEnabled]
  );

  // Start timer when game becomes running
  useEffect(() => {
    if (game.status === 'running') {
      startTimer();
    }
  }, [game.status, game.activePlayer, startTimer]);

  // Pause / Resume
  const togglePause = useCallback(() => {
    if (settings.hapticEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    setGame((prev) => {
      if (prev.status === 'running') {
        stopTimer();
        return { ...prev, status: 'paused' };
      }
      if (prev.status === 'paused') {
        return { ...prev, status: 'running' };
      }
      return prev;
    });
  }, [stopTimer, settings.hapticEnabled]);

  // Reset game with current or new time control
  const resetGame = useCallback(
    (tc?: TimeControl) => {
      stopTimer();
      if (settings.hapticEnabled) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
      setGame(createInitialState(tc ?? game.timeControl));
    },
    [stopTimer, game.timeControl, settings.hapticEnabled]
  );

  // Change time control (resets the game)
  const setTimeControl = useCallback(
    (tc: TimeControl) => {
      resetGame(tc);
    },
    [resetGame]
  );

  // Update settings
  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  return {
    game,
    settings,
    pressClock,
    togglePause,
    resetGame,
    setTimeControl,
    updateSettings,
  };
}
