import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RADIUS, SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { getRecipes } from '../services/recipeStorage';
import { BREW_CATEGORIES, Recipe } from '../types/recipe';

export default function StatistikScreen() {
  const { colors } = useTheme();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(useCallback(() => {
    let active = true;
    setLoading(true);
    getRecipes().then((data) => { if (active) setRecipes(data); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []));

  const favorites = recipes.filter((item) => item.isFavorite);
  const maxCategory = Math.max(1, ...BREW_CATEGORIES.map((category) => recipes.filter((item) => item.category === category).length));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={[styles.back, { backgroundColor: colors.surfaceMuted }]}><Ionicons name="chevron-back" size={22} color={colors.primary} /></Pressable>
          <Text style={[styles.title, { color: colors.text }]}>Statistik</Text>
        </View>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Ringkasan koleksi resep yang tersimpan di BrewNote.</Text>
        {loading ? <ActivityIndicator color={colors.primary} /> : (
          <>
            <View style={styles.metrics}>
              <View style={[styles.metric, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.metricIcon, { backgroundColor: colors.surfaceMuted }]}><Ionicons name="cafe-outline" size={21} color={colors.primary} /></View>
                <Text style={[styles.metricValue, { color: colors.text }]}>{recipes.length}</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Total resep</Text>
              </View>
              <View style={[styles.metric, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.metricIcon, { backgroundColor: colors.dangerBg }]}><Ionicons name="heart" size={21} color={colors.favorite} /></View>
                <Text style={[styles.metricValue, { color: colors.text }]}>{favorites.length}</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Resep favorit</Text>
              </View>
            </View>

            <View style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.panelTitle, { color: colors.text }]}>Resep berdasarkan kategori</Text>
              {BREW_CATEGORIES.map((category) => {
                const count = recipes.filter((item) => item.category === category).length;
                return (
                  <View key={category} style={styles.categoryRow}>
                    <View style={styles.categoryLabelRow}>
                      <Text style={[styles.categoryLabel, { color: colors.text }]}>{category}</Text>
                      <Text style={[styles.categoryCount, { color: colors.textSecondary }]}>{count}</Text>
                    </View>
                    <View style={[styles.track, { backgroundColor: colors.surfaceMuted }]}>
                      <View style={[styles.progress, { backgroundColor: colors.primary, width: `${(count / maxCategory) * 100}%` }]} />
                    </View>
                  </View>
                );
              })}
            </View>

            <View style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.panelTitle, { color: colors.text }]}>Resep favorit</Text>
              {favorites.length === 0 ? (
                <Text style={[styles.empty, { color: colors.textSecondary }]}>Belum ada resep yang ditandai favorit.</Text>
              ) : favorites.map((item) => (
                <Pressable key={item.id} onPress={() => router.push(`/recipe/${item.id}`)} style={styles.favoriteRow}>
                  <View style={[styles.rank, { backgroundColor: colors.surfaceMuted }]}><Ionicons name="heart" size={14} color={colors.favorite} /></View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.favoriteTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.favoriteMeta, { color: colors.textSecondary }]}>{item.category} · {item.prepTimeMinutes} menit</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </Pressable>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: SPACING.lg, gap: 13, paddingBottom: 35 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 40, height: 40, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 25, fontWeight: '700' },
  subtitle: { fontSize: 13, lineHeight: 20 },
  metrics: { flexDirection: 'row', gap: 12, marginTop: 4 },
  metric: { flex: 1, borderWidth: 1, borderRadius: RADIUS.lg, padding: 15, gap: 5 },
  metricIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  metricValue: { fontSize: 27, fontWeight: '800' },
  metricLabel: { fontSize: 12 },
  panel: { borderWidth: 1, borderRadius: RADIUS.lg, padding: 16, gap: 15 },
  panelTitle: { fontSize: 17, fontWeight: '700' },
  categoryRow: { gap: 7 },
  categoryLabelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  categoryLabel: { fontSize: 13, fontWeight: '600' },
  categoryCount: { fontSize: 12 },
  track: { height: 9, borderRadius: 5, overflow: 'hidden' },
  progress: { height: '100%', borderRadius: 5 },
  empty: { fontSize: 13 },
  favoriteRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  rank: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  favoriteTitle: { fontSize: 14, fontWeight: '700' },
  favoriteMeta: { fontSize: 11, marginTop: 3 },
});
