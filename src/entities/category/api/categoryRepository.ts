import { httpGet } from '@/shared/api/httpClient';
import type { Area, Category } from '../model/types';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

interface MealDbCategoryDto {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

interface CategoriesResponseDto {
  categories: MealDbCategoryDto[] | null;
}

interface AreasResponseDto {
  meals: Array<{ strArea: string }> | null;
}

export const CategoryRepository = {
  async listCategories(signal?: AbortSignal): Promise<Category[]> {
    const data = await httpGet<CategoriesResponseDto>(`${BASE_URL}/categories.php`, signal);
    return (data.categories ?? []).map((item) => ({
      id: item.idCategory,
      name: item.strCategory,
      thumbnail: item.strCategoryThumb,
      description: item.strCategoryDescription,
    }));
  },

  async listAreas(signal?: AbortSignal): Promise<Area[]> {
    const data = await httpGet<AreasResponseDto>(`${BASE_URL}/list.php?a=list`, signal);
    return (data.meals ?? [])
      .map((item) => ({ name: item.strArea }))
      .filter((area) => area.name && area.name !== 'Unknown')
      .sort((a, b) => a.name.localeCompare(b.name));
  },
};
