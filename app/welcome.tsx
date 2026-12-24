import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COFFEE_IMAGES } from '../constants/coffeeImages';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function WelcomeScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Image
          source={COFFEE_IMAGES['caramel-macchiato']}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <View style={styles.textBlock}>
          <Text style={[styles.brand, { color: colors.primary }]}>BrewNote</Text>
          <Text style={[styles.headline, { color: colors.text }]}>
            Ingat setiap{'\n'}racikan favoritmu.
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            Simpan resep, atur waktu seduh, dan catat apa yang ingin kamu coba lain kali.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.ctaButton,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={[styles.ctaText, { color: colors.textOnPrimary }]}>
            Mulai menjelajah
          </Text>
          <Ionicons name="arrow-forward" size={18} color={colors.textOnPrimary} />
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
  },
  content: {
    flex: 1,
    paddingTop: SPACING.sm,
  },
  heroImage: {
    width: '100%',
    height: '56%',
    borderRadius: RADIUS.xl,
  },
  textBlock: {
    marginTop: SPACING.lg,
    gap: 10,
  },
  brand: {
    fontSize: 17,
    fontWeight: '700',
  },
  headline: {
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 42,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
  footer: {
    paddingBottom: SPACING.lg,
    paddingTop: SPACING.md,
  },
  ctaButton: {
    height: 58,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
