import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  CreateCustomRecipeInput,
  CustomRecipe,
  RecipeFilterParams,
} from '../model/types';
import { CustomRecipeRepository } from './customRecipeRepository';
import { RecipeRepository } from './recipeRepository';

export const recipeKeys = {
  all: ['recipes'] as const,
  list: (filters: RecipeFilterParams) => [...recipeKeys.all, 'list', filters] as const,
  detail: (id: string) => [...recipeKeys.all, 'detail', id] as const,
  related: (category: string, excludeId: string) =>
    [...recipeKeys.all, 'related', category, excludeId] as const,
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

export function useRelatedRecipesQuery(category: string | undefined, excludeId: string) {
  return useQuery({
    queryKey: recipeKeys.related(category ?? '', excludeId),
    queryFn: ({ signal }) =>
      RecipeRepository.getRelatedByCategory(category ?? '', excludeId, signal),
    enabled: Boolean(category),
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
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: recipeKeys.custom() });
      const previous = queryClient.getQueryData<CustomRecipe[]>(recipeKeys.custom());
      if (previous) {
        queryClient.setQueryData<CustomRecipe[]>(
          recipeKeys.custom(),
          previous.map((item) =>
            item.id === id ? { ...item, isCooked: !item.isCooked } : item
          )
        );
      }
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(recipeKeys.custom(), context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: recipeKeys.custom() });
    },
  });
}

export function useDeleteCustomRecipeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => CustomRecipeRepository.remove(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: recipeKeys.custom() });
      const previous = queryClient.getQueryData<CustomRecipe[]>(recipeKeys.custom());
      if (previous) {
        queryClient.setQueryData<CustomRecipe[]>(
          recipeKeys.custom(),
          previous.filter((item) => item.id !== id)
        );
      }
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(recipeKeys.custom(), context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: recipeKeys.custom() });
    },
  });
}
