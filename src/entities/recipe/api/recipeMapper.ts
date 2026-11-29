import type { IngredientItem, Recipe, RecipeSummary } from '../model/types';

export interface MealSummaryDto {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
}

export interface MealDetailDto extends MealSummaryDto {
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
}

export function mapMealSummaryDto(dto: MealSummaryDto): RecipeSummary {
  return {
    id: dto.idMeal,
    title: dto.strMeal.trim(),
    thumbnail: dto.strMealThumb,
    category: dto.strCategory || undefined,
    area: dto.strArea || undefined,
  };
}

export function mapMealDetailDto(dto: MealDetailDto): Recipe {
  const ingredients: IngredientItem[] = [];

  for (let i = 1; i <= 20; i++) {
    const rawName = dto[`strIngredient${i}`];
    const rawMeasure = dto[`strMeasure${i}`];
    const name = rawName?.trim() ?? '';
    const measure = rawMeasure?.trim() ?? '';

    if (name) {
      ingredients.push({ name, measure: measure || 'за смаком' });
    }
  }

  const rawInstructions = dto.strInstructions?.trim() ?? '';
  const steps = rawInstructions
    .split(/\r?\n+/)
    .map((line) => line.replace(/^(step\s*\d+[:.]?\s*)/i, '').trim())
    .filter((line) => line.length > 0);

  const tags = dto.strTags
    ? dto.strTags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];

  return {
    id: dto.idMeal,
    title: dto.strMeal.trim(),
    thumbnail: dto.strMealThumb,
    category: dto.strCategory || 'Загальна',
    area: dto.strArea || 'Міжнародна',
    instructions: rawInstructions,
    steps,
    ingredients,
    tags,
    youtubeUrl: dto.strYoutube?.trim() || undefined,
    sourceUrl: dto.strSource?.trim() || undefined,
  };
}
