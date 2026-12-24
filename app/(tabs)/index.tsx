import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRecipeImageSource } from '../../constants/coffeeImages';
import { RADIUS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';
import { getRecipes, toggleFavorite } from '../../services/recipeStorage';
import { Recipe } from '../../types/recipe';

export default function BerandaScreen() {
  const { colors } = useTheme();
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  const loadRecipes = useCallback(async () => {
    const data = await getRecipes();
    setRecipes(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [loadRecipes])
  );

  const handleToggleFavorite = async (id: string) => {
    await toggleFavorite(id);
    await loadRecipes();
  };

  const featuredRecipe = recipes[0];
  const popularRecipes = recipes.slice(1, 5);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.brandTitle, { color: colors.text }]}>BrewNote</Text>
          <Pressable
            style={({ pressed }) => [
              styles.notesPill,
              { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={() => router.push('/notes')}
          >
            <Ionicons name="document-text-outline" size={16} color={colors.primary} />
            <Text style={[styles.notesPillText, { color: colors.primary }]}>Catatan</Text>
          </Pressable>
        </View>

        {/* Search Trigger -> Jelajahi */}
        <Pressable
          style={({ pressed }) => [
            styles.searchBar,
            { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={() => router.push('/(tabs)/explore')}
        >
          <Ionicons name="search-outline" size={18} color={colors.textSecondary} />
          <Text style={[styles.searchPlaceholder, { color: colors.textSecondary }]}>
            Cari resep kopi
          </Text>
        </Pressable>

        {/* Featured Card ("PILIHAN HARI INI") */}
        {featuredRecipe && (
          <Pressable
            style={({ pressed }) => [
              styles.featuredCard,
              { backgroundColor: colors.primaryDark, opacity: pressed ? 0.95 : 1 },
            ]}
            onPress={() => router.push(`/recipe/${featuredRecipe.id}`)}
          >
            <View style={styles.featuredLeft}>
              <Text style={[styles.featuredEyebrow, { color: colors.accent }]}>
                PILIHAN HARI INI
              </Text>
              <Text style={styles.featuredTitle} numberOfLines={2}>
                {featuredRecipe.title}
              </Text>
              <View
                style={[styles.featuredCta, { backgroundColor: '#F2E7D9' }]}
              >
                <Text style={styles.featuredCtaText}>Lihat resep</Text>
                <Ionicons name="arrow-forward" size={15} color="#342119" />
              </View>
            </View>
            <Image
              source={getRecipeImageSource(featuredRecipe.imageUri)}
              style={styles.featuredImage}
              resizeMode="cover"
            />
          </Pressable>
        )}

        {/* Section Header: Resep populer */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Resep populer</Text>
          <Pressable
            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
            onPress={() => router.push('/(tabs)/explore')}
          >
            <Text style={[styles.seeAllText, { color: colors.primary }]}>Lihat semua</Text>
          </Pressable>
        </View>

        {/* Popular Recipes 2-Column Grid */}
        <View style={styles.grid}>
          {popularRecipes.map((item) => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                styles.recipeCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.92 : 1,
                },
              ]}
              onPress={() => router.push(`/recipe/${item.id}`)}
            >
              <View style={styles.imageWrapper}>
                <Image
                  source={getRecipeImageSource(item.imageUri)}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                <Pressable
                  style={styles.favBadge}
                  hitSlop={8}
                  onPress={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(item.id);
                  }}
                >
                  <Ionicons
                    name={item.isFavorite ? 'heart' : 'heart-outline'}
                    size={16}
                    color={item.isFavorite ? colors.favorite : '#342119'}
                  />
                </Pressable>
              </View>
              <View style={styles.cardBody}>
                <Text
                  style={[styles.cardTitle, { color: colors.text }]}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <View style={styles.metaRow}>
                  <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
                  <Text
                    style={[styles.cardMeta, { color: colors.textSecondary }]}
                    numberOfLines={1}
                  >
                    {item.prepTimeMinutes} menit · {item.difficulty}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Timer Seduh Shortcut Button */}
        <Pressable
          style={({ pressed }) => [
            styles.timerBanner,
            { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.88 : 1 },
          ]}
          onPress={() => router.push('/timer')}
        >
          <Ionicons name="timer-outline" size={20} color={colors.primary} />
          <Text style={[styles.timerBannerText, { color: colors.primary }]}>
            Buka timer seduh
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '700',
  },
  notesPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 42,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
  },
  notesPillText: {
    fontSize: 13,
    fontWeight: '600',
  },
  searchBar: {
    height: 48,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: SPACING.md,
  },
  searchPlaceholder: {
    fontSize: 14,
    fontWeight: '600',
  },
  featuredCard: {
    height: 214,
    borderRadius: 21,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  featuredLeft: {
    flex: 1,
    padding: 18,
    justifyContent: 'space-between',
  },
  featuredEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  featuredTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 30,
  },
  featuredCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 44,
    borderRadius: RADIUS.md,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  featuredCtaText: {
    color: '#342119',
    fontSize: 13,
    fontWeight: '600',
  },
  featuredImage: {
    width: '48%',
    height: '100%',
    borderRadius: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  recipeCard: {
    width: '48%',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
  },
  imageWrapper: {
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: 118,
    borderRadius: 14,
  },
  favBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    padding: 10,
    gap: 5,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardMeta: {
    fontSize: 12,
    fontWeight: '500',
  },
  timerBanner: {
    height: 58,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  timerBannerText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
