import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useKeepAwake } from 'expo-keep-awake';
import ClockFace from './src/ClockFace';
import ControlBar from './src/ControlBar';
import SettingsScreen from './src/SettingsScreen';
import { useChessClock } from './src/useChessClock';
import { COLORS } from './src/constants';
import { TimeControl, AppSettings } from './src/types';

type AppScreen = 'game' | 'settings';

export default function App() {
  // Keep screen awake during gameplay
  useKeepAwake();

  const {
    game,
    settings,
    pressClock,
    togglePause,
    resetGame,
    setTimeControl,
    updateSettings,
  } = useChessClock();

  const [currentScreen, setCurrentScreen] = useState<AppScreen>('game');

  // Handle reset with confirmation when game is in progress
  const handleReset = useCallback(() => {
    if (game.status === 'running' || game.status === 'paused') {
      Alert.alert(
        'Reset Game',
        'Are you sure you want to reset the current game?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Reset',
            style: 'destructive',
            onPress: () => resetGame(),
          },
        ]
      );
    } else {
      resetGame();
    }
  }, [game.status, resetGame]);

  // Handle settings open (pause game first)
  const handleOpenSettings = useCallback(() => {
    if (game.status === 'running') {
      togglePause();
    }
    setCurrentScreen('settings');
  }, [game.status, togglePause]);

  // Handle time control change from settings
  const handleSelectTimeControl = useCallback(
    (tc: TimeControl) => {
      setTimeControl(tc);
    },
    [setTimeControl]
  );

  const handleUpdateSettings = useCallback(
    (partial: Partial<AppSettings>) => {
      updateSettings(partial);
    },
    [updateSettings]
  );

  if (currentScreen === 'settings') {
    return (
      <View style={styles.container}>
        <StatusBar style="light" hidden />
        <SettingsScreen
          currentTimeControl={game.timeControl}
          settings={settings}
          onSelectTimeControl={handleSelectTimeControl}
          onUpdateSettings={handleUpdateSettings}
          onBack={() => setCurrentScreen('game')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" hidden />

      {/* Player 2 - Top half (rotated 180° so they can read it from across the table) */}
      <ClockFace
        player="player2"
        game={game}
        onPress={() => pressClock('player2')}
        isTop={true}
      />

      {/* Control bar in the middle */}
      <ControlBar
        status={game.status}
        onPause={togglePause}
        onReset={handleReset}
        onSettings={handleOpenSettings}
      />

      {/* Player 1 - Bottom half (normal orientation, the player holding the phone) */}
      <ClockFace
        player="player1"
        game={game}
        onPress={() => pressClock('player1')}
        isTop={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
