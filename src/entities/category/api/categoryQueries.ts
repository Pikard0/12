import { useQuery } from '@tanstack/react-query';
import { CategoryRepository } from './categoryRepository';

export const categoryKeys = {
  all: ['categories'] as const,
  list: () => [...categoryKeys.all, 'list'] as const,
  areas: () => [...categoryKeys.all, 'areas'] as const,
};

export function useCategoriesQuery() {
  return useQuery({
    queryKey: categoryKeys.list(),
    queryFn: ({ signal }) => CategoryRepository.listCategories(signal),
    staleTime: 1000 * 60 * 30,
  });
}

export function useAreasQuery() {
  return useQuery({
    queryKey: categoryKeys.areas(),
    queryFn: ({ signal }) => CategoryRepository.listAreas(signal),
    staleTime: 1000 * 60 * 30,
  });
}
