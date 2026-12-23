import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COFFEE_IMAGES } from '../constants/coffeeImages';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { colors, mode, setMode } = useTheme();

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
        <Text style={[styles.headerTitle, { color: colors.text }]}>Pengaturan</Text>
      </View>

      {/* Preview Section (BN 14 & BN 28) */}
      <View style={styles.content}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>
          Pratinjau tampilan
        </Text>

        <Image
          source={COFFEE_IMAGES['caramel-macchiato']}
          style={styles.previewImage}
          resizeMode="cover"
        />

        <Text style={[styles.previewTitle, { color: colors.text }]}>
          Caramel Macchiato
        </Text>

        {/* Mode Toggle Buttons: Terang / Gelap */}
        <View style={styles.toggleRow}>
          <Pressable
            style={({ pressed }) => [
              styles.modeButton,
              {
                backgroundColor: mode === 'light' ? '#834324' : '#F2E7D9',
                opacity: pressed ? 0.9 : 1,
              },
            ]}
            onPress={() => setMode('light')}
          >
            <Ionicons
              name="sunny-outline"
              size={18}
              color={mode === 'light' ? '#FFFFFF' : '#342119'}
            />
            <Text
              style={[
                styles.modeButtonText,
                { color: mode === 'light' ? '#FFFFFF' : '#342119' },
              ]}
            >
              Terang
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.modeButton,
              {
                backgroundColor: mode === 'dark' ? '#834324' : '#F2E7D9',
                opacity: pressed ? 0.9 : 1,
              },
            ]}
            onPress={() => setMode('dark')}
          >
            <Ionicons
              name="moon-outline"
              size={18}
              color={mode === 'dark' ? '#FFFFFF' : '#342119'}
            />
            <Text
              style={[
                styles.modeButtonText,
                { color: mode === 'dark' ? '#FFFFFF' : '#342119' },
              ]}
            >
              Gelap
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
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
  content: {
    marginTop: SPACING.md,
    gap: 18,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  previewImage: {
    width: '100%',
    height: 245,
    borderRadius: 16,
  },
  previewTitle: {
    fontSize: 23,
    fontWeight: '700',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modeButton: {
    flex: 1,
    height: 54,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
