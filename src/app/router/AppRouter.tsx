import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { StateFeedback } from '@/shared/ui/StateFeedback/StateFeedback';
import { AppLayout } from '../layout/AppLayout';

const RecipesPage = lazy(() => import('@/features/recipe-catalog/pages/RecipesPage'));
const RecipeDetailsPage = lazy(
  () => import('@/features/recipe-details/pages/RecipeDetailsPage')
);
const PlannerPage = lazy(() => import('@/features/meal-planner/pages/PlannerPage'));
const FavoritesPage = lazy(() => import('@/features/favorites/pages/FavoritesPage'));
const NotFoundPage = lazy(() => import('./NotFoundPage'));

export function AppRouter() {
  return (
    <HashRouter>
      <Suspense fallback={<StateFeedback variant="loading" title="Завантаження сторінки..." />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<RecipesPage />} />
            <Route path="/recipes/:id" element={<RecipeDetailsPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
