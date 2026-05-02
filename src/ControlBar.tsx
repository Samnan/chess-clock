import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameStatus } from './types';
import { COLORS } from './constants';

interface ControlBarProps {
  status: GameStatus;
  onPause: () => void;
  onReset: () => void;
  onSettings: () => void;
}

export default function ControlBar({ status, onPause, onReset, onSettings }: ControlBarProps) {
  const showPause = status === 'running' || status === 'paused';

  return (
    <View style={styles.container}>
      {/* Settings / Time control */}
      <TouchableOpacity
        style={styles.button}
        onPress={onSettings}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="timer-outline" size={22} color={COLORS.textSecondary} />
      </TouchableOpacity>

      {/* Pause / Play */}
      {showPause && (
        <TouchableOpacity
          style={[styles.button, styles.centerButton]}
          onPress={onPause}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={status === 'running' ? 'pause' : 'play'}
            size={24}
            color={COLORS.textPrimary}
          />
        </TouchableOpacity>
      )}

      {/* Reset */}
      <TouchableOpacity
        style={styles.button}
        onPress={onReset}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="refresh" size={22} color={COLORS.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    height: 52,
    backgroundColor: COLORS.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerButton: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
});
