import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRecipeImageSource } from '../../constants/coffeeImages';
import { RADIUS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';
import { getRecipes, toggleFavorite } from '../../services/recipeStorage';
import { BREW_CATEGORIES, BrewCategory, Recipe } from '../../types/recipe';

export default function JelajahiScreen() {
  const { colors } = useTheme();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<BrewCategory | 'Semua'>('Semua');

  const loadRecipes = useCallback(async () => setRecipes(await getRecipes()), []);
  useFocusEffect(useCallback(() => { loadRecipes(); }, [loadRecipes]));

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return recipes.filter((item) => {
      const matchesCategory = category === 'Semua' || item.category === category;
      const matchesQuery = !term || item.title.toLocaleLowerCase().includes(term) || item.description.toLocaleLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [recipes, query, category]);

  const handleFavorite = async (id: string) => {
    await toggleFavorite(id);
    await loadRecipes();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)'))} style={[styles.back, { backgroundColor: colors.surfaceMuted }]}>
            <Ionicons name="chevron-back" size={23} color={colors.primary} />
          </Pressable>
          <Text style={[styles.title, { color: colors.text }]}>Jelajahi</Text>
          <View style={{ width: 42 }} />
        </View>

        <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={19} color={colors.textSecondary} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Cari nama atau deskripsi resep" placeholderTextColor={colors.textMuted} style={[styles.searchInput, { color: colors.text }]} returnKeyType="search" />
          {query.length > 0 && <Pressable onPress={() => setQuery('')}><Ionicons name="close-circle" size={19} color={colors.textMuted} /></Pressable>}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {(['Semua', ...BREW_CATEGORIES] as const).map((item) => {
            const active = category === item;
            return (
              <Pressable key={item} onPress={() => setCategory(item)} style={[styles.filter, { backgroundColor: active ? colors.primary : colors.surfaceMuted }]}>
                <Text style={{ color: active ? '#FFFFFF' : colors.text, fontSize: 13, fontWeight: '600' }}>{item}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.resultHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Semua resep</Text>
          <Text style={[styles.count, { color: colors.textSecondary }]}>{filtered.length} resep</Text>
        </View>

        {filtered.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="search-outline" size={42} color={colors.primary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Resep tidak ditemukan</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Coba kata kunci atau kategori lainnya.</Text>
            <Pressable onPress={() => { setQuery(''); setCategory('Semua'); }} style={[styles.reset, { backgroundColor: colors.primary }]}>
              <Text style={styles.resetText}>Reset pencarian</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.grid}>
            {filtered.map((item) => (
              <Pressable key={item.id} onPress={() => router.push(`/recipe/${item.id}`)} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View>
                  <Image source={getRecipeImageSource(item.imageUri)} style={styles.image} />
                  <Pressable onPress={(e) => { e.stopPropagation(); handleFavorite(item.id); }} hitSlop={8} style={styles.favorite}>
                    <Ionicons name={item.isFavorite ? 'heart' : 'heart-outline'} size={18} color={item.isFavorite ? colors.favorite : '#342119'} />
                  </Pressable>
                </View>
                <View style={styles.cardBody}>
                  <Text numberOfLines={1} style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
                  <Text numberOfLines={1} style={[styles.meta, { color: colors.textSecondary }]}>{item.prepTimeMinutes} menit · {item.difficulty}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg, paddingBottom: 36, gap: 18 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { width: 42, height: 42, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 25, fontWeight: '700' },
  search: { minHeight: 50, borderRadius: RADIUS.md, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  searchInput: { flex: 1, fontSize: 14, paddingVertical: 10 },
  filters: { gap: 8, paddingRight: 10 },
  filter: { paddingHorizontal: 15, paddingVertical: 10, borderRadius: RADIUS.full },
  resultHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontSize: 19, fontWeight: '700' },
  count: { fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 },
  card: { width: '48%', borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  image: { width: '100%', height: 125 },
  favorite: { position: 'absolute', right: 9, top: 9, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.94)', alignItems: 'center', justifyContent: 'center' },
  cardBody: { padding: 10, gap: 5 },
  cardTitle: { fontSize: 13, fontWeight: '700' },
  meta: { fontSize: 12 },
  empty: { borderWidth: 1, borderRadius: RADIUS.lg, padding: 25, alignItems: 'center', gap: 10, marginTop: 12 },
  emptyTitle: { fontSize: 17, fontWeight: '700' },
  emptyText: { fontSize: 13, textAlign: 'center' },
  reset: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: RADIUS.md, marginTop: 5 },
  resetText: { color: '#FFFFFF', fontWeight: '700' },
});
