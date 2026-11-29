import type { SortOrder } from '@/shared/types/common';

export interface IngredientItem {
  name: string;
  measure: string;
}

export interface RecipeSummary {
  id: string;
  title: string;
  thumbnail: string;
  category?: string;
  area?: string;
}

export interface Recipe extends RecipeSummary {
  category: string;
  area: string;
  instructions: string;
  steps: string[];
  ingredients: IngredientItem[];
  tags: string[];
  youtubeUrl?: string;
  sourceUrl?: string;
}

export interface RecipeFilterParams {
  search: string;
  category: string;
  area: string;
  sort: SortOrder;
  page: number;
  pageSize?: number;
}

export interface CustomRecipe {
  id: string;
  title: string;
  category: string;
  prepMinutes: number;
  servings: number;
  ingredientsText: string;
  instructions: string;
  isCooked: boolean;
  createdAt: string;
}

export type CreateCustomRecipeInput = Omit<CustomRecipe, 'id' | 'isCooked' | 'createdAt'>;
