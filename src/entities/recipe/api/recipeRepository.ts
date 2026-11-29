import { ApiError, httpGet } from '@/shared/api/httpClient';
import type { PaginatedResult } from '@/shared/types/common';
import type { Recipe, RecipeFilterParams, RecipeSummary } from '../model/types';
import {
  mapMealDetailDto,
  mapMealSummaryDto,
  type MealDetailDto,
  type MealSummaryDto,
} from './recipeMapper';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
const DEFAULT_PAGE_SIZE = 9;

interface MealsListResponseDto<T> {
  meals: T[] | null;
}

export const RecipeRepository = {
  async list(
    params: RecipeFilterParams,
    signal?: AbortSignal
  ): Promise<PaginatedResult<RecipeSummary>> {
    const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE;
    const search = params.search.trim();
    const category = params.category.trim();
    const area = params.area.trim();

    let items: RecipeSummary[] = [];

    if (category) {
      const data = await httpGet<MealsListResponseDto<MealSummaryDto>>(
        `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
        signal
      );
      items = (data.meals ?? []).map((meal) => ({
        ...mapMealSummaryDto(meal),
        category,
      }));
    } else if (area) {
      const data = await httpGet<MealsListResponseDto<MealSummaryDto>>(
        `${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`,
        signal
      );
      items = (data.meals ?? []).map((meal) => ({
        ...mapMealSummaryDto(meal),
        area,
      }));
    } else {
      const data = await httpGet<MealsListResponseDto<MealDetailDto>>(
        `${BASE_URL}/search.php?s=${encodeURIComponent(search)}`,
        signal
      );
      items = (data.meals ?? []).map(mapMealSummaryDto);
    }

    if ((category || area) && search) {
      const normalized = search.toLowerCase();
      items = items.filter((item) => item.title.toLowerCase().includes(normalized));
    }

    const sorted = [...items].sort((a, b) => {
      const comparison = a.title.localeCompare(b.title);
      return params.sort === 'desc' ? -comparison : comparison;
    });

    const totalItems = sorted.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const currentPage = Math.min(Math.max(1, params.page), totalPages);
    const startIndex = (currentPage - 1) * pageSize;

    return {
      items: sorted.slice(startIndex, startIndex + pageSize),
      totalItems,
      totalPages,
      currentPage,
      pageSize,
    };
  },

  async getById(id: string, signal?: AbortSignal): Promise<Recipe> {
    const data = await httpGet<MealsListResponseDto<MealDetailDto>>(
      `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`,
      signal
    );

    const meal = data.meals?.[0];
    if (!meal) {
      throw new ApiError('Рецепт не знайдено', 404);
    }

    return mapMealDetailDto(meal);
  },

  async getRelatedByCategory(
    category: string,
    excludeId: string,
    signal?: AbortSignal
  ): Promise<RecipeSummary[]> {
    const data = await httpGet<MealsListResponseDto<MealSummaryDto>>(
      `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
      signal
    );

    return (data.meals ?? [])
      .filter((item) => item.idMeal !== excludeId)
      .slice(0, 4)
      .map((item) => ({
        ...mapMealSummaryDto(item),
        category,
      }));
  },
};
