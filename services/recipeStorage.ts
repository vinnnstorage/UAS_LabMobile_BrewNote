import AsyncStorage from '@react-native-async-storage/async-storage';
import { DUMMY_RECIPES } from '../data/dummyRecipes';
import { Recipe, RecipeInput } from '../types/recipe';

const RECIPES_STORAGE_KEY = '@brewnote_recipes_v1';

/**
 * Ambil semua resep dari AsyncStorage.
 * Jika masih kosong (pertama kali buka app), otomatis isi dengan DUMMY_RECIPES.
 */
export async function getRecipes(): Promise<Recipe[]> {
  try {
    const raw = await AsyncStorage.getItem(RECIPES_STORAGE_KEY);
    if (!raw) {
      await AsyncStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(DUMMY_RECIPES));
      return DUMMY_RECIPES;
    }
    return JSON.parse(raw) as Recipe[];
  } catch (error) {
    console.error('Failed to load recipes:', error);
    return DUMMY_RECIPES;
  }
}

export async function getRecipeById(id: string): Promise<Recipe | undefined> {
  const recipes = await getRecipes();
  return recipes.find((item) => item.id === id);
}

export async function addRecipe(input: RecipeInput): Promise<Recipe> {
  const recipes = await getRecipes();
  const now = new Date().toISOString();
  const newRecipe: Recipe = {
    ...input,
    id: `recipe-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  const updated = [newRecipe, ...recipes];
  await AsyncStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(updated));
  return newRecipe;
}

export async function updateRecipe(
  id: string,
  changes: Partial<RecipeInput>
): Promise<Recipe | null> {
  const recipes = await getRecipes();
  let updatedRecipe: Recipe | null = null;

  const updated = recipes.map((item) => {
    if (item.id !== id) return item;
    updatedRecipe = {
      ...item,
      ...changes,
      updatedAt: new Date().toISOString(),
    };
    return updatedRecipe;
  });

  if (updatedRecipe) {
    await AsyncStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(updated));
  }
  return updatedRecipe;
}

export async function deleteRecipe(id: string): Promise<void> {
  const recipes = await getRecipes();
  const filtered = recipes.filter((item) => item.id !== id);
  await AsyncStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(filtered));
}

export async function toggleFavorite(id: string): Promise<Recipe | null> {
  const target = await getRecipeById(id);
  if (!target) return null;
  return updateRecipe(id, { isFavorite: !target.isFavorite });
}

export async function resetToDummyRecipes(): Promise<Recipe[]> {
  await AsyncStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(DUMMY_RECIPES));
  return DUMMY_RECIPES;
}
