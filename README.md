# Mise — Recipe Planner & Meal Prep

Підсумковий SPA-застосунок для планування харчування, пошуку кулінарних рецептів та ведення власної кулінарної книги.

## Предметна область
**№4 — Recipe Planner**:
- Каталог рецептів з пошуком, фільтрацією за категоріями й кухнями світу, сортуванням та пагінацією.
- Детальна сторінка рецепту з інгредієнтами, покроковою інструкцією, додаванням до тижневого плану та схожими стравами.
- Тижневий планувальник меню (Понеділок–Неділя, Сніданок/Обід/Вечеря).
- Власні рецепти з CRUD-операціями та оптимістичними оновленнями.
- Обране та інтерактивний список покупок.

## Технологічний стек
- **React 19** + **TypeScript** + **Vite**
- **React Router v7** (`HashRouter`, lazy-loaded routes, query-param sync)
- **TanStack Query v5** (server state, caching, dependent queries, prefetching, optimistic mutations)
- **Zustand v5** (`persist` middleware для client/UI state)
- **React Hook Form + Zod** (валідація форм)
- **SCSS + BEM** + CSS Custom Properties (світла й темна тема)

## Інструкція запуску
```bash
# 1. Встановити залежності
npm install

# 2. Запустити dev-сервер
npm run dev

# 3. Перевірити типи та лінтер
npm run lint
npx tsc -b

# 4. Зібрати production build
npm run build
```

## Архітектура проєкту (Feature-first)
```text
src/
├── app/        # Провайдери, роутинг, layout, глобальні SCSS-теми та змінні
├── features/   # Функціональні модулі (recipe-catalog, recipe-details, meal-planner, favorites, theme-toggle, planner-state)
├── entities/   # Доменні моделі, мапери DTO -> UI, Repository та TanStack Query hooks
└── shared/     # Базовий HTTP-клієнт, утиліти, повторно використовувані UI-компоненти
```

**Напрямок залежностей:** `app` → `features` → `entities` → `shared`.
- UI-компоненти не взаємодіють із `fetch` або сирими полями API (`strMeal`, `strIngredient1..20`).
- Уся HTTP-взаємодія та трансформація DTO ізольована в `RecipeRepository`, `CategoryRepository` та `CustomRecipeRepository`.

## Розподіл Server State та Client State
- **Server state (TanStack Query):** рецепти (`useRecipesQuery`, `useRecipeDetailsQuery`, `useRelatedRecipesQuery`), категорії та кухні (`useCategoriesQuery`, `useAreasQuery`), а також CRUD для власних рецептів (`useCustomRecipesQuery`, `useCreateCustomRecipeMutation`, `useToggleCustomRecipeMutation`, `useDeleteCustomRecipeMutation` з оптимістичним оновленням).
- **Client / UI state (Zustand + `persist`):** обрані рецепти, тижневий план харчування, список покупок, активна тема (`light`/`dark`) та toast-сповіщення.

## Deployed Version
- GitHub Pages: *додайте посилання після push у ваш GitHub-репозиторій (`https://<username>.github.io/<repo-name>/`)*
