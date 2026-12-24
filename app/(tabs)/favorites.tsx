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

type ActiveSegment = 'favorites' | 'collection';

const DEFAULT_RECIPE_IDS = new Set([
  'recipe-1',
  'recipe-2',
  'recipe-3',
  'recipe-4',
  'recipe-5',
  'recipe-6',
]);

export default function FavoritScreen() {
  const { colors } = useTheme();
  const [segment, setSegment] = useState<ActiveSegment>('favorites');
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

  const displayedRecipes =
    segment === 'favorites'
      ? recipes.filter((item) => item.isFavorite)
      : recipes.filter((item) => !DEFAULT_RECIPE_IDS.has(item.id));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={[styles.headerTitle, { color: colors.text }]}>Favorit</Text>

        {/* Segmented Control (BN 8 · Resep favorit | Koleksi saya) */}
        <View style={styles.segmentRow}>
          <Pressable
            style={[
              styles.segmentBtn,
              {
                backgroundColor:
                  segment === 'favorites' ? colors.primary : colors.surfaceMuted,
              },
            ]}
            onPress={() => setSegment('favorites')}
          >
            <Text
              style={[
                styles.segmentText,
                {
                  color:
                    segment === 'favorites' ? colors.textOnPrimary : colors.primary,
                },
              ]}
            >
              Resep favorit
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.segmentBtn,
              {
                backgroundColor:
                  segment === 'collection' ? colors.primary : colors.surfaceMuted,
              },
            ]}
            onPress={() => setSegment('collection')}
          >
            <Text
              style={[
                styles.segmentText,
                {
                  color:
                    segment === 'collection' ? colors.textOnPrimary : colors.primary,
                },
              ]}
            >
              Koleksi saya
            </Text>
          </Pressable>
        </View>

        {/* Content Grid or Empty State */}
        {displayedRecipes.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name={segment === 'favorites' ? 'heart-outline' : 'cafe-outline'}
              size={40}
              color={colors.primary}
            />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              {segment === 'favorites'
                ? 'Belum ada resep favorit'
                : 'Koleksi resep kamu masih kosong'}
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              {segment === 'favorites'
                ? 'Tandai resep kopi favoritmu agar mudah ditemukan lagi kapan saja.'
                : 'Buat racikan kopi buatanmu sendiri lewat tombol + di bawah.'}
            </Text>
            <Pressable
              style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
              onPress={() =>
                router.push(
                  segment === 'favorites' ? '/(tabs)/explore' : '/(tabs)/add'
                )
              }
            >
              <Text style={[styles.emptyBtnText, { color: colors.textOnPrimary }]}>
                {segment === 'favorites' ? 'Jelajahi resep' : 'Tambah resep baru'}
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.grid}>
            {displayedRecipes.map((item) => (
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
                    <Ionicons
                      name="time-outline"
                      size={12}
                      color={colors.textSecondary}
                    />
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
        )}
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
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 12,
  },
  segmentBtn: {
    flex: 1,
    height: 46,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginTop: 4,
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
  emptyCard: {
    marginTop: SPACING.lg,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyBtn: {
    marginTop: 8,
    height: 46,
    paddingHorizontal: 22,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
