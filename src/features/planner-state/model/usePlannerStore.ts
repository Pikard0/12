import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { IngredientItem, RecipeSummary } from '@/entities/recipe/model/types';

export type DayOfWeek =
  | 'Понеділок'
  | 'Вівторок'
  | 'Середа'
  | 'Четвер'
  | 'П’ятниця'
  | 'Субота'
  | 'Неділя';

export type MealSlot = 'breakfast' | 'lunch' | 'dinner';

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'Понеділок',
  'Вівторок',
  'Середа',
  'Четвер',
  'П’ятниця',
  'Субота',
  'Неділя',
];

export const MEAL_SLOT_LABELS: Record<MealSlot, string> = {
  breakfast: 'Сніданок',
  lunch: 'Обід',
  dinner: 'Вечеря',
};

export interface MealPlanEntry {
  id: string;
  day: DayOfWeek;
  slot: MealSlot;
  recipeId: string;
  title: string;
  thumbnail?: string;
  note?: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  measure: string;
  checked: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface PlannerState {
  favorites: RecipeSummary[];
  mealPlan: MealPlanEntry[];
  shoppingList: ShoppingItem[];
  toasts: ToastMessage[];

  toggleFavorite: (recipe: RecipeSummary) => void;
  addMealPlanEntry: (entry: Omit<MealPlanEntry, 'id'>) => void;
  removeMealPlanEntry: (id: string) => void;
  clearMealPlan: () => void;

  addShoppingItem: (name: string, measure: string) => void;
  addIngredientsBatch: (ingredients: IngredientItem[]) => void;
  toggleShoppingItem: (id: string) => void;
  removeShoppingItem: (id: string) => void;
  clearCheckedShopping: () => void;

  addToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

export const usePlannerStore = create<PlannerState>()(
  persist(
    (set, get) => ({
      favorites: [],
      mealPlan: [],
      shoppingList: [],
      toasts: [],

      toggleFavorite: (recipe) => {
        const exists = get().favorites.some((item) => item.id === recipe.id);
        set((state) => ({
          favorites: exists
            ? state.favorites.filter((item) => item.id !== recipe.id)
            : [recipe, ...state.favorites],
        }));
        get().addToast(
          exists ? `Видалено з обраного: ${recipe.title}` : `Додано до обраного: ${recipe.title}`,
          exists ? 'info' : 'success'
        );
      },

      addMealPlanEntry: (entry) => {
        const newEntry: MealPlanEntry = {
          ...entry,
          id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        };
        set((state) => ({
          mealPlan: [...state.mealPlan, newEntry],
        }));
        get().addToast(
          `Заплановано «${entry.title}» на ${entry.day} (${MEAL_SLOT_LABELS[entry.slot]})`,
          'success'
        );
      },

      removeMealPlanEntry: (id) => {
        set((state) => ({
          mealPlan: state.mealPlan.filter((item) => item.id !== id),
        }));
        get().addToast('Страву видалено з плану', 'info');
      },

      clearMealPlan: () => {
        set({ mealPlan: [] });
        get().addToast('Тижневий план очищено', 'info');
      },

      addShoppingItem: (name, measure) => {
        const trimmed = name.trim();
        if (!trimmed) return;

        set((state) => ({
          shoppingList: [
            {
              id: `shop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              name: trimmed,
              measure: measure.trim() || '1 шт.',
              checked: false,
            },
            ...state.shoppingList,
          ],
        }));
        get().addToast(`Додано до списку покупок: ${trimmed}`, 'success');
      },

      addIngredientsBatch: (ingredients) => {
        const existingNames = new Set(
          get().shoppingList.map((item) => item.name.toLowerCase())
        );

        const toAdd: ShoppingItem[] = ingredients
          .filter((ing) => !existingNames.has(ing.name.toLowerCase()))
          .map((ing, index) => ({
            id: `shop-${Date.now()}-${index}`,
            name: ing.name,
            measure: ing.measure,
            checked: false,
          }));

        if (toAdd.length === 0) {
          get().addToast('Усі інгредієнти вже є у списку покупок', 'info');
          return;
        }

        set((state) => ({
          shoppingList: [...toAdd, ...state.shoppingList],
        }));
        get().addToast(`Додано ${toAdd.length} інгредієнтів до списку покупок`, 'success');
      },

      toggleShoppingItem: (id) => {
        set((state) => ({
          shoppingList: state.shoppingList.map((item) =>
            item.id === id ? { ...item, checked: !item.checked } : item
          ),
        }));
      },

      removeShoppingItem: (id) => {
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => item.id !== id),
        }));
      },

      clearCheckedShopping: () => {
        set((state) => ({
          shoppingList: state.shoppingList.filter((item) => !item.checked),
        }));
        get().addToast('Куплені продукти прибрано зі списку', 'info');
      },

      addToast: (text, tone = 'info') => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-3), { id, text, tone }],
        }));
        window.setTimeout(() => {
          get().dismissToast(id);
        }, 3500);
      },

      dismissToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== id),
        }));
      },
    }),
    {
      name: 'mise-planner-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        mealPlan: state.mealPlan,
        shoppingList: state.shoppingList,
      }),
    }
  )
);
