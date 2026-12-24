import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipeForm from '../../../components/RecipeForm';
import { RADIUS, SPACING } from '../../../constants/theme';
import { useTheme } from '../../../context/ThemeContext';
import { getRecipeById, updateRecipe } from '../../../services/recipeStorage';
import { Recipe, RecipeInput } from '../../../types/recipe';
import { showAlert } from '../../../utils/alert';

export default function EditResepScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!id) {
      setLoading(false);
      return;
    }
    getRecipeById(id)
      .then((found) => {
        if (active) {
          setRecipe(found ?? null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else if (id) {
      router.replace(`/recipe/${id}`);
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleSubmit = async (input: RecipeInput) => {
    if (!recipe) return;
    await updateRecipe(recipe.id, input);
    showAlert('Resep diperbarui', `"${input.title}" berhasil diperbarui.`);
    handleBack();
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
        <Ionicons name="alert-circle-outline" size={40} color={colors.primary} />
        <Text style={[styles.notFoundTitle, { color: colors.text }]}>
          Resep tidak ditemukan
        </Text>
        <Pressable
          style={[styles.backBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backBtnText}>Kembali</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.topBar}>
        <Pressable
          style={[styles.backSquare, { backgroundColor: colors.surfaceMuted }]}
          onPress={handleBack}
        >
          <Ionicons name="chevron-back" size={23} color={colors.primary} />
        </Pressable>
        <Text style={[styles.topTitle, { color: colors.text }]}>Edit Resep</Text>
      </SafeAreaView>

      <View style={styles.formWrap}>
        <RecipeForm
          initialRecipe={recipe}
          submitLabel="Perbarui Resep"
          onSubmit={handleSubmit}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  backSquare: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  formWrap: {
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
  backBtn: {
    paddingHorizontal: 20,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
