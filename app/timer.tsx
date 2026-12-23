import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COFFEE_IMAGES } from '../constants/coffeeImages';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

const PRESETS = [
  { label: '3 dtk (Demo)', seconds: 3 },
  { label: '1:30', seconds: 90 },
  { label: '2:30', seconds: 150 },
  { label: '3:00', seconds: 180 },
];

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function TimerScreen() {
  const { colors, isDark } = useTheme();
  const [selectedSeconds, setSelectedSeconds] = useState(3);
  const [secondsLeft, setSecondsLeft] = useState(3);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const handleSelectPreset = (sec: number) => {
    setIsRunning(false);
    setSelectedSeconds(sec);
    setSecondsLeft(sec);
  };

  const handlePrimaryAction = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(selectedSeconds);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const isFinished = secondsLeft === 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            { backgroundColor: '#F2E7D9', opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#342119" />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Timer seduh</Text>
      </View>

      {/* Hero Photo */}
      <Image
        source={COFFEE_IMAGES['caramel-macchiato']}
        style={styles.heroImage}
        resizeMode="cover"
      />

      {/* Preset Chips */}
      <View style={styles.presetRow}>
        {PRESETS.map((preset) => {
          const active = selectedSeconds === preset.seconds;
          return (
            <Pressable
              key={preset.label}
              style={[
                styles.presetChip,
                {
                  backgroundColor: active ? colors.primary : colors.surfaceMuted,
                },
              ]}
              onPress={() => handleSelectPreset(preset.seconds)}
            >
              <Text
                style={[
                  styles.presetText,
                  { color: active ? colors.textOnPrimary : colors.primary },
                ]}
              >
                {preset.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Countdown Block */}
      <View style={styles.timerBlock}>
        <Text style={[styles.timerLabel, { color: colors.text }]}>
          {isFinished ? 'Seduhan siap!' : 'Demo hitung mundur'}
        </Text>
        <Text
          style={[
            styles.timerDigits,
            { color: isDark ? colors.accent : colors.primary },
          ]}
        >
          {formatTime(secondsLeft)}
        </Text>
        <Text style={[styles.timerHint, { color: colors.textSecondary }]}>
          {isFinished
            ? 'Kopi kamu sudah siap dinikmati.'
            : isRunning
              ? 'Sedang menghitung mundur...'
              : selectedSeconds === 3
                ? 'Simulasi 3 detik terakhir'
                : 'Tekan mulai untuk memulai timer seduh'}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={handlePrimaryAction}
        >
          <Ionicons
            name={isFinished ? 'refresh' : isRunning ? 'pause' : 'play'}
            size={18}
            color={colors.textOnPrimary}
          />
          <Text style={[styles.primaryBtnText, { color: colors.textOnPrimary }]}>
            {isFinished
              ? 'Ulangi timer'
              : isRunning
                ? 'Jeda timer'
                : 'Mulai simulasi'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryBtn,
            { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={() => router.replace('/(tabs)')}
        >
          <Ionicons name="home-outline" size={18} color={colors.primary} />
          <Text style={[styles.secondaryBtnText, { color: colors.primary }]}>
            Ke beranda
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'space-between',
    paddingBottom: SPACING.lg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingTop: SPACING.sm,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '700',
  },
  heroImage: {
    width: '100%',
    height: 210,
    borderRadius: 16,
    marginTop: SPACING.sm,
  },
  presetRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: SPACING.sm,
  },
  presetChip: {
    flex: 1,
    height: 36,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetText: {
    fontSize: 12,
    fontWeight: '600',
  },
  timerBlock: {
    alignItems: 'center',
    gap: 6,
    marginVertical: SPACING.sm,
  },
  timerLabel: {
    fontSize: 22,
    fontWeight: '700',
  },
  timerDigits: {
    fontSize: 64,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  timerHint: {
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    height: 55,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryBtn: {
    height: 52,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
