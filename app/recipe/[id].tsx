import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DeleteConfirmModal from '../../components/DeleteConfirmModal';
import { getRecipeImageSource } from '../../constants/coffeeImages';
import { RADIUS, SPACING } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';
import { addHistory } from '../../services/historyStorage';
import {
  deleteRecipe,
  getRecipeById,
  toggleFavorite,
} from '../../services/recipeStorage';
import { Recipe } from '../../types/recipe';
import { showAlert } from '../../utils/alert';

function splitIngredient(raw: string): { name: string; amount?: string } {
  const separators = [' — ', ' - ', ' : '];
  for (const sep of separators) {
    const idx = raw.indexOf(sep);
    if (idx > 0) {
      return {
        name: raw.slice(0, idx).trim(),
        amount: raw.slice(idx + sep.length).trim(),
      };
    }
  }
  return { name: raw };
}

export default function DetailResepScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const loadRecipe = useCallback(async () => {
    if (!id) {
      setLoading(false);
      return;
    }
    const found = await getRecipeById(id);
    setRecipe(found ?? null);
    setLoading(false);
    if (found) {
      addHistory(found.id).catch(() => {});
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadRecipe();
    }, [loadRecipe])
  );

  const handleToggleFavorite = async () => {
    if (!recipe) return;
    const updated = await toggleFavorite(recipe.id);
    if (updated) {
      setRecipe(updated);
    }
  };

  const handleConfirmDelete = async () => {
    if (!recipe) return;
    setShowDeleteModal(false);
    await deleteRecipe(recipe.id);
    showAlert('Resep dihapus', `"${recipe.title}" berhasil dihapus.`);
    router.replace('/(tabs)');
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (!recipe) {
    return (
      <SafeAreaView style={[styles.centered, { backgroundColor: colors.background }]}>
        <Ionicons name="cafe-outline" size={44} color={colors.primary} />
        <Text style={[styles.notFoundTitle, { color: colors.text }]}>
          Resep tidak ditemukan
        </Text>
        <Pressable
          style={[styles.notFoundBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.notFoundBtnText}>Kembali ke Beranda</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image + Floating Controls */}
        <View style={styles.heroWrapper}>
          <Image
            source={getRecipeImageSource(recipe.imageUri)}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <SafeAreaView edges={['top']} style={styles.floatingBar}>
            <Pressable
              style={[styles.floatingBtn, { backgroundColor: '#FCF8F2' }]}
              onPress={handleBack}
            >
              <Ionicons name="chevron-back" size={24} color="#342119" />
            </Pressable>

            <View style={styles.floatingRight}>
              <Pressable
                style={[styles.floatingBtn, { backgroundColor: '#FCF8F2' }]}
                onPress={() => router.push(`/recipe/edit/${recipe.id}`)}
              >
                <Ionicons name="create-outline" size={21} color="#342119" />
              </Pressable>
              <Pressable
                style={[styles.floatingBtn, { backgroundColor: '#FDECEC' }]}
                onPress={() => setShowDeleteModal(true)}
              >
                <Ionicons name="trash-outline" size={20} color="#A3372D" />
              </Pressable>
            </View>
          </SafeAreaView>
        </View>

        {/* Body Content */}
        <View style={styles.body}>
          <View style={[styles.categoryChip, { backgroundColor: colors.surfaceMuted }]}>
            <Text style={[styles.categoryText, { color: colors.primary }]}>
              {recipe.category}
            </Text>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{recipe.title}</Text>

          <View style={styles.metaRow}>
            <Ionicons name="time-outline" size={15} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {recipe.prepTimeMinutes} menit · {recipe.servings} porsi · {recipe.difficulty}
            </Text>
          </View>

          {recipe.description ? (
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              {recipe.description}
            </Text>
          ) : null}

          {/* Bahan */}
          <Text style={[styles.sectionHeading, { color: colors.text }]}>Bahan</Text>
          <View
            style={[
              styles.cardBox,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {recipe.ingredients.map((item, idx) => {
              const parsed = splitIngredient(item);
              const isLast = idx === recipe.ingredients.length - 1;
              return (
                <View
                  key={`${item}-${idx}`}
                  style={[
                    styles.ingredientRow,
                    !isLast && { borderBottomWidth: 1, borderBottomColor: colors.border },
                  ]}
                >
                  <Text style={[styles.ingredientName, { color: colors.text }]}>
                    {parsed.name}
                  </Text>
                  {parsed.amount ? (
                    <Text style={[styles.ingredientAmount, { color: colors.primary }]}>
                      {parsed.amount}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </View>

          {/* Cara membuat */}
          <Text style={[styles.sectionHeading, { color: colors.text }]}>
            Cara membuat
          </Text>
          <View style={styles.stepsList}>
            {recipe.steps.map((step, idx) => (
              <View
                key={`${step}-${idx}`}
                style={[
                  styles.stepRow,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}
              >
                <View style={[styles.stepNumberBox, { backgroundColor: colors.surfaceMuted }]}>
                  <Text style={[styles.stepNumber, { color: colors.primary }]}>
                    {idx + 1}
                  </Text>
                </View>
                <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Catatan */}
          {recipe.notes ? (
            <View
              style={[
                styles.noteBox,
                { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
              ]}
            >
              <View style={styles.noteHeader}>
                <Ionicons name="bulb-outline" size={17} color={colors.primary} />
                <Text style={[styles.noteTitle, { color: colors.primary }]}>Catatan</Text>
              </View>
              <Text style={[styles.noteText, { color: colors.text }]}>{recipe.notes}</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* Bottom Action Bar (BN 5 / BN 19 / BN 20) */}
      <SafeAreaView
        edges={['bottom']}
        style={[
          styles.bottomBar,
          { backgroundColor: colors.surface, borderTopColor: colors.border },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.timerBtn,
            { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={() => router.push('/timer')}
        >
          <Ionicons name="timer-outline" size={18} color={colors.primary} />
          <Text style={[styles.timerBtnText, { color: colors.primary }]}>
            Timer seduh
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.favoriteBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 },
          ]}
          onPress={handleToggleFavorite}
        >
          <Ionicons
            name={recipe.isFavorite ? 'heart' : 'heart-outline'}
            size={18}
            color="#FFFFFF"
          />
          <Text style={styles.favoriteBtnText}>
            {recipe.isFavorite ? 'Tersimpan di favorit' : 'Simpan ke favorit'}
          </Text>
        </Pressable>
      </SafeAreaView>

      <DeleteConfirmModal
        visible={showDeleteModal}
        title={`Hapus "${recipe.title}"?`}
        message="Resep yang dihapus tidak dapat dikembalikan lagi."
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: 12,
  },
  notFoundTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  notFoundBtn: {
    marginTop: 8,
    paddingHorizontal: 20,
    height: 46,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollContent: {
    paddingBottom: 28,
  },
  heroWrapper: {
    position: 'relative',
    width: '100%',
    height: 280,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  floatingBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  floatingRight: {
    flexDirection: 'row',
    gap: 10,
  },
  floatingBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
    shadowRadius: 4,
  },
  body: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    gap: 10,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 4,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 14,
    marginBottom: 4,
  },
  cardBox: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 12,
  },
  ingredientName: {
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  ingredientAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
  stepsList: {
    gap: 10,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  stepNumberBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '500',
    marginTop: 2,
  },
  noteBox: {
    marginTop: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  noteText: {
    fontSize: 14,
    lineHeight: 20,
  },
  bottomBar: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: SPACING.lg,
    paddingTop: 12,
    paddingBottom: 14,
    borderTopWidth: 1,
  },
  timerBtn: {
    flex: 1,
    height: 54,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  timerBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
  favoriteBtn: {
    flex: 1.3,
    height: 54,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  favoriteBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
