import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Player, GameState } from './types';
import { formatClockDisplay } from './utils';
import { COLORS, LOW_TIME_THRESHOLD, CRITICAL_TIME_THRESHOLD } from './constants';

interface ClockFaceProps {
  player: Player;
  game: GameState;
  onPress: () => void;
  isTop: boolean; // Player 2 is top (rotated 180°)
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ClockFace({ player, game, onPress, isTop }: ClockFaceProps) {
  const playerState = game[player];
  const isActive = game.activePlayer === player && game.status === 'running';
  const isPaused = game.activePlayer === player && game.status === 'paused';
  const isFinished = game.status === 'finished';
  const hasLost = isFinished && playerState.timeRemainingMs <= 0;
  const hasWon = isFinished && playerState.timeRemainingMs > 0;
  const isIdle = game.status === 'idle';

  const timeDisplay = useMemo(
    () => formatClockDisplay(playerState.timeRemainingMs),
    [playerState.timeRemainingMs]
  );

  const isLowTime = playerState.timeRemainingMs <= LOW_TIME_THRESHOLD && playerState.timeRemainingMs > CRITICAL_TIME_THRESHOLD;
  const isCriticalTime = playerState.timeRemainingMs <= CRITICAL_TIME_THRESHOLD && playerState.timeRemainingMs > 0;

  const getBackgroundColor = () => {
    if (hasLost) return COLORS.danger;
    if (hasWon) return isTop ? COLORS.player2Active : COLORS.player1Active;
    if (isActive) return isTop ? COLORS.player2Active : COLORS.player1Active;
    if (isPaused) return COLORS.bgElevated;
    return COLORS.inactive;
  };

  const getTextColor = () => {
    if (hasLost) return '#FFF';
    if (isActive || hasWon) return '#FFF';
    if (isCriticalTime) return COLORS.danger;
    if (isLowTime) return COLORS.warning;
    return COLORS.inactiveText;
  };

  const canPress = () => {
    if (isFinished) return false;
    if (isIdle) return true; // Either player can start
    if (game.status === 'paused') return false;
    return isActive;
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor() },
        isTop && styles.rotated,
      ]}
      onPress={onPress}
      disabled={!canPress()}
      activeOpacity={0.85}
    >
      <View style={styles.content}>
        {/* Move counter */}
        <View style={styles.moveContainer}>
          {playerState.moves > 0 && (
            <Text style={[styles.moveText, { color: getTextColor() }]}>
              {playerState.moves} {playerState.moves === 1 ? 'move' : 'moves'}
            </Text>
          )}
        </View>

        {/* Time display */}
        <View style={styles.timeContainer}>
          <Text
            style={[
              styles.timeMain,
              { color: getTextColor() },
              isCriticalTime && !hasLost && styles.timePulse,
            ]}
          >
            {timeDisplay.main}
            {timeDisplay.sub ? (
              <Text style={styles.timeSub}>{timeDisplay.sub}</Text>
            ) : null}
          </Text>
        </View>

        {/* Status indicator */}
        <View style={styles.statusContainer}>
          {hasLost && (
            <Text style={[styles.statusText, { color: '#FFF' }]}>⏱ TIME</Text>
          )}
          {hasWon && (
            <Text style={[styles.statusText, { color: '#FFF' }]}>✓ WIN</Text>
          )}
          {isPaused && (
            <Text style={[styles.statusText, { color: COLORS.textMuted }]}>
              ⏸ PAUSED
            </Text>
          )}
          {isIdle && (
            <Text style={[styles.statusText, { color: COLORS.textMuted }]}>
              TAP TO START
            </Text>
          )}
          {game.timeControl.incrementInSeconds > 0 && !isFinished && !isIdle && (
            <Text style={[styles.incrementText, { color: isActive ? 'rgba(255,255,255,0.5)' : COLORS.textMuted }]}>
              +{game.timeControl.incrementInSeconds}s
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 0,
  },
  rotated: {
    transform: [{ rotate: '180deg' }],
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 24,
  },
  moveContainer: {
    height: 28,
    justifyContent: 'center',
    marginBottom: 4,
  },
  moveText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
  },
  timeMain: {
    fontSize: SCREEN_WIDTH * 0.22,
    fontWeight: '200',
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
  },
  timeSub: {
    fontSize: SCREEN_WIDTH * 0.15,
    fontWeight: '200',
  },
  timePulse: {
    opacity: 0.9,
  },
  statusContainer: {
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 3,
  },
  incrementText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 1,
  },
});
