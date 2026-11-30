import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  CreateCustomRecipeInput,
  RecipeFilterParams,
} from '../model/types';
import { CustomRecipeRepository } from './customRecipeRepository';
import { RecipeRepository } from './recipeRepository';

export const recipeKeys = {
  all: ['recipes'] as const,
  list: (filters: RecipeFilterParams) => [...recipeKeys.all, 'list', filters] as const,
  detail: (id: string) => [...recipeKeys.all, 'detail', id] as const,
  custom: () => [...recipeKeys.all, 'custom'] as const,
};

export function useRecipesQuery(filters: RecipeFilterParams) {
  return useQuery({
    queryKey: recipeKeys.list(filters),
    queryFn: ({ signal }) => RecipeRepository.list(filters, signal),
    placeholderData: (previousData) => previousData,
  });
}

export function useRecipeDetailsQuery(id: string) {
  return useQuery({
    queryKey: recipeKeys.detail(id),
    queryFn: ({ signal }) => RecipeRepository.getById(id, signal),
    enabled: Boolean(id),
  });
}

export function useCustomRecipesQuery() {
  return useQuery({
    queryKey: recipeKeys.custom(),
    queryFn: () => CustomRecipeRepository.list(),
  });
}

export function useCreateCustomRecipeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCustomRecipeInput) => CustomRecipeRepository.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recipeKeys.custom() });
    },
  });
}

export function useToggleCustomRecipeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => CustomRecipeRepository.toggleCooked(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recipeKeys.custom() });
    },
  });
}

export function useDeleteCustomRecipeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => CustomRecipeRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: recipeKeys.custom() });
    },
  });
}
