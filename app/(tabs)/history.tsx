import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRecipeImageSource } from '../../constants/coffeeImages';
import { RADIUS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';
import { clearHistory, getHistory, HistoryEntry } from '../../services/historyStorage';
import { getRecipes } from '../../services/recipeStorage';
import { Recipe } from '../../types/recipe';
import { showConfirm } from '../../utils/alert';

type HistoryItem = HistoryEntry & { recipe: Recipe };

export default function RiwayatScreen() {
  const { colors } = useTheme();
  const [items, setItems] = useState<HistoryItem[]>([]);

  const load = useCallback(async () => {
    const [history, recipes] = await Promise.all([getHistory(), getRecipes()]);
    const recipeMap = new Map(recipes.map((recipe) => [recipe.id, recipe]));
    setItems(history.flatMap((entry) => {
      const recipe = recipeMap.get(entry.recipeId);
      return recipe ? [{ ...entry, recipe }] : [];
    }));
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const confirmClear = () =>
    showConfirm(
      'Bersihkan riwayat?',
      'Semua daftar resep yang pernah dibuka akan dihapus.',
      async () => {
        await clearHistory();
        setItems([]);
      },
      'Bersihkan'
    );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Riwayat</Text>
          {items.length > 0 && <Pressable onPress={confirmClear}><Text style={[styles.clear, { color: colors.danger }]}>Bersihkan</Text></Pressable>}
        </View>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Resep yang terakhir kamu lihat.</Text>
        {items.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="time-outline" size={42} color={colors.primary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Belum ada riwayat</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary, textAlign: 'center' }]}>Resep yang kamu buka akan muncul di sini.</Text>
            <Pressable onPress={() => router.push('/(tabs)/explore')} style={[styles.button, { backgroundColor: colors.primary }]}><Text style={styles.buttonText}>Jelajahi resep</Text></Pressable>
          </View>
        ) : items.map((entry) => (
          <Pressable key={entry.recipeId} onPress={() => router.push(`/recipe/${entry.recipeId}`)} style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Image source={getRecipeImageSource(entry.recipe.imageUri)} style={styles.image} />
            <View style={styles.info}>
              <Text numberOfLines={1} style={[styles.recipeTitle, { color: colors.text }]}>{entry.recipe.title}</Text>
              <Text style={[styles.meta, { color: colors.textSecondary }]}>{entry.recipe.category} · {entry.recipe.prepTimeMinutes} menit</Text>
              <Text style={[styles.date, { color: colors.textMuted }]}>{new Date(entry.viewedAt).toLocaleString('id-ID')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={19} color={colors.textMuted} />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: SPACING.lg, gap: 12, paddingBottom: 35 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 26, fontWeight: '700' },
  clear: { fontSize: 13, fontWeight: '700' },
  subtitle: { fontSize: 13, lineHeight: 19 },
  empty: { marginTop: 24, borderWidth: 1, borderRadius: RADIUS.lg, padding: 24, alignItems: 'center', gap: 12 },
  emptyTitle: { fontSize: 17, fontWeight: '700' },
  button: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: RADIUS.md, marginTop: 4 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
  row: { borderWidth: 1, borderRadius: RADIUS.md, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  image: { width: 76, height: 76, borderRadius: 12 },
  info: { flex: 1, gap: 5 },
  recipeTitle: { fontSize: 15, fontWeight: '700' },
  meta: { fontSize: 12 },
  date: { fontSize: 11 },
});
