import type { CreateCustomRecipeInput, CustomRecipe } from '../model/types';

const STORAGE_KEY = 'mise_custom_recipes_v1';

const SEED_RECIPES: CustomRecipe[] = [
  {
    id: 'custom-1',
    title: 'Вівсянка з карамелізованим яблуком та корицею',
    category: 'Breakfast',
    prepMinutes: 15,
    servings: 2,
    ingredientsText: 'Вівсяні пластівці — 100 г\nМолоко — 250 мл\nЯблуко — 1 шт.\nКориця — 1 ч.л.\nМед — 1 ст.л.',
    instructions:
      'Залийте пластівці молоком і варіть 5 хвилин. Наріжте яблуко кубиками, обсмажте з медом і корицею до м’якості та викладіть зверху.',
    isCooked: false,
    createdAt: '2026-11-28T08:30:00.000Z',
  },
];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function readStorage(): CustomRecipe[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_RECIPES));
      return SEED_RECIPES;
    }
    return JSON.parse(raw) as CustomRecipe[];
  } catch {
    return SEED_RECIPES;
  }
}

function writeStorage(recipes: CustomRecipe[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

export const CustomRecipeRepository = {
  async list(): Promise<CustomRecipe[]> {
    await delay(250);
    return readStorage();
  },

  async create(input: CreateCustomRecipeInput): Promise<CustomRecipe> {
    await delay(450);
    const created: CustomRecipe = {
      ...input,
      id: `custom-${Date.now()}`,
      isCooked: false,
      createdAt: new Date().toISOString(),
    };
    const next = [created, ...readStorage()];
    writeStorage(next);
    return created;
  },

  async toggleCooked(id: string): Promise<CustomRecipe> {
    await delay(250);
    const items = readStorage();
    const target = items.find((item) => item.id === id);
    if (!target) {
      throw new Error('Власний рецепт не знайдено');
    }
    const updated = { ...target, isCooked: !target.isCooked };
    writeStorage(items.map((item) => (item.id === id ? updated : item)));
    return updated;
  },

  async remove(id: string): Promise<void> {
    await delay(350);
    const next = readStorage().filter((item) => item.id !== id);
    writeStorage(next);
  },
};
