export type BrewCategory =
  | 'Espresso'
  | 'Manual Brew'
  | 'Iced Coffee'
  | 'Milk Based'
  | 'Cold Brew'
  | 'Non-Coffee';

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit';

export interface Recipe {
  id: string;
  title: string;
  category: BrewCategory;
  prepTimeMinutes: number;
  servings: number;
  difficulty: Difficulty;
  description: string;
  ingredients: string[];
  steps: string[];
  notes?: string;
  imageUri?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export type RecipeInput = Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>;

export interface PersonalNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export const BREW_CATEGORIES: BrewCategory[] = [
  'Espresso',
  'Manual Brew',
  'Iced Coffee',
  'Milk Based',
  'Cold Brew',
  'Non-Coffee',
];

export const DIFFICULTIES: Difficulty[] = ['Mudah', 'Sedang', 'Sulit'];
