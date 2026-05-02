import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TimeControl, AppSettings } from './types';
import { TIME_CONTROLS, COLORS } from './constants';

interface SettingsScreenProps {
  currentTimeControl: TimeControl;
  settings: AppSettings;
  onSelectTimeControl: (tc: TimeControl) => void;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
  onBack: () => void;
}

export default function SettingsScreen({
  currentTimeControl,
  settings,
  onSelectTimeControl,
  onUpdateSettings,
  onBack,
}: SettingsScreenProps) {
  const [customMinutes, setCustomMinutes] = useState('5');
  const [customIncrement, setCustomIncrement] = useState('0');

  // Group time controls by category
  const categories = ['Bullet', 'Blitz', 'Rapid', 'Classical'];

  const handleCustomApply = () => {
    const mins = parseInt(customMinutes, 10) || 5;
    const inc = parseInt(customIncrement, 10) || 0;
    const custom: TimeControl = {
      id: 'custom',
      name: 'Custom',
      label: inc > 0 ? `${mins}|${inc}` : `${mins} min`,
      timeInSeconds: mins * 60,
      incrementInSeconds: inc,
    };
    onSelectTimeControl(custom);
    onBack();
  };

  const handleSelectPreset = (tc: TimeControl) => {
    onSelectTimeControl(tc);
    onBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Time Controls */}
        <Text style={styles.sectionTitle}>TIME CONTROL</Text>

        {categories.map((cat) => {
          const controls = TIME_CONTROLS.filter(
            (tc) => tc.name === cat && tc.id !== 'custom'
          );
          if (controls.length === 0) return null;

          return (
            <View key={cat} style={styles.categorySection}>
              <Text style={styles.categoryLabel}>{cat}</Text>
              <View style={styles.chipRow}>
                {controls.map((tc) => (
                  <TouchableOpacity
                    key={tc.id}
                    style={[
                      styles.chip,
                      currentTimeControl.id === tc.id && styles.chipActive,
                    ]}
                    onPress={() => handleSelectPreset(tc)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        currentTimeControl.id === tc.id && styles.chipTextActive,
                      ]}
                    >
                      {tc.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          );
        })}

        {/* Custom */}
        <View style={styles.categorySection}>
          <Text style={styles.categoryLabel}>Custom</Text>
          <View style={styles.customRow}>
            <View style={styles.customField}>
              <Text style={styles.customLabel}>Minutes</Text>
              <TextInput
                style={styles.customInput}
                value={customMinutes}
                onChangeText={setCustomMinutes}
                keyboardType="number-pad"
                maxLength={4}
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
            <View style={styles.customField}>
              <Text style={styles.customLabel}>Increment (s)</Text>
              <TextInput
                style={styles.customInput}
                value={customIncrement}
                onChangeText={setCustomIncrement}
                keyboardType="number-pad"
                maxLength={3}
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
            <TouchableOpacity
              style={styles.applyButton}
              onPress={handleCustomApply}
            >
              <Ionicons name="checkmark" size={22} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Preferences */}
        <Text style={styles.sectionTitle}>PREFERENCES</Text>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name={settings.soundEnabled ? 'volume-high' : 'volume-mute'}
              size={20}
              color={COLORS.textSecondary}
            />
            <Text style={styles.settingLabel}>Sound</Text>
          </View>
          <View
            style={[
              styles.toggle,
              settings.soundEnabled && styles.toggleActive,
            ]}
          >
            <View
              style={[
                styles.toggleKnob,
                settings.soundEnabled && styles.toggleKnobActive,
              ]}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => onUpdateSettings({ hapticEnabled: !settings.hapticEnabled })}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name="phone-portrait-outline"
              size={20}
              color={COLORS.textSecondary}
            />
            <Text style={styles.settingLabel}>Haptic Feedback</Text>
          </View>
          <View
            style={[
              styles.toggle,
              settings.hapticEnabled && styles.toggleActive,
            ]}
          >
            <View
              style={[
                styles.toggleKnob,
                settings.hapticEnabled && styles.toggleKnobActive,
              ]}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => onUpdateSettings({ showMoveCount: !settings.showMoveCount })}
        >
          <View style={styles.settingInfo}>
            <Ionicons
              name="list-outline"
              size={20}
              color={COLORS.textSecondary}
            />
            <Text style={styles.settingLabel}>Show Move Count</Text>
          </View>
          <View
            style={[
              styles.toggle,
              settings.showMoveCount && styles.toggleActive,
            ]}
          >
            <View
              style={[
                styles.toggleKnob,
                settings.showMoveCount && styles.toggleKnobActive,
              ]}
            />
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRight: {
    width: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 2,
    marginTop: 24,
    marginBottom: 16,
  },
  categorySection: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accentLight,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: '#FFF',
  },
  customRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  customField: {
    flex: 1,
  },
  customLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  customInput: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: COLORS.accent,
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.inactive,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: COLORS.accent,
  },
  toggleKnob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.textMuted,
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
    backgroundColor: '#FFF',
  },
});
