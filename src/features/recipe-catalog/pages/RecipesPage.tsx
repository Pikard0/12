import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRecipesQuery } from '@/entities/recipe/api/recipeQueries';
import { useDebounce } from '@/shared/hooks/useDebounce';
import type { SortOrder } from '@/shared/types/common';
import { Button } from '@/shared/ui/Button/Button';
import { Pagination } from '@/shared/ui/Pagination/Pagination';
import { StateFeedback } from '@/shared/ui/StateFeedback/StateFeedback';
import { RecipeCard } from '../ui/RecipeCard';
import { RecipeFilters } from '../ui/RecipeFilters';
import './RecipesPage.scss';

export default function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get('search') ?? '';
  const urlCategory = searchParams.get('category') ?? '';
  const urlArea = searchParams.get('area') ?? '';
  const urlSort = (searchParams.get('sort') === 'desc' ? 'desc' : 'asc') as SortOrder;
  const urlPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const [searchInput, setSearchInput] = useState(urlSearch);
  const debouncedSearch = useDebounce(searchInput, 350);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    updateParams({ search: value.trim() || null, page: null });
  };

  const handleCategoryChange = (value: string) => {
    updateParams({
      category: value || null,
      area: value ? null : urlArea || null,
      page: null,
    });
  };

  const handleAreaChange = (value: string) => {
    updateParams({
      area: value || null,
      category: value ? null : urlCategory || null,
      page: null,
    });
  };

  const handleSortChange = (value: SortOrder) => {
    updateParams({ sort: value === 'asc' ? null : value, page: null });
  };

  const handlePageChange = (page: number) => {
    updateParams({ page: page <= 1 ? null : String(page) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSearchInput('');
    setSearchParams({}, { replace: true });
  };

  const { data, isLoading, isError, error, refetch, isFetching } = useRecipesQuery({
    search: debouncedSearch,
    category: urlCategory,
    area: urlArea,
    sort: urlSort,
    page: urlPage,
    pageSize: 9,
  });

  return (
    <div className="recipes-page">
      <header className="recipes-page__hero">
        <div>
          <p className="recipes-page__eyebrow">Кулінарний каталог</p>
          <h1 className="recipes-page__title">Знайдіть ідеальну страву на тиждень</h1>
          <p className="recipes-page__subtitle">
            Шукайте рецепти з усього світу, зберігайте улюблені та плануйте меню на кожен день.
          </p>
        </div>
      </header>

      <RecipeFilters
        search={searchInput}
        category={urlCategory}
        area={urlArea}
        sort={urlSort}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onAreaChange={handleAreaChange}
        onSortChange={handleSortChange}
        onReset={handleReset}
      />

      <div className="recipes-page__meta">
        <span>
          {data
            ? `Знайдено рецептів: ${data.totalItems}`
            : 'Оновлення каталогу...'}
        </span>
        {isFetching && !isLoading && (
          <span className="recipes-page__updating">Оновлення...</span>
        )}
      </div>

      {isLoading ? (
        <StateFeedback
          variant="loading"
          title="Завантажуємо рецепти..."
          description="Отримуємо актуальні страви з TheMealDB."
        />
      ) : isError ? (
        <StateFeedback
          variant="error"
          title="Помилка завантаження рецептів"
          description={error instanceof Error ? error.message : undefined}
          onRetry={() => refetch()}
        />
      ) : !data || data.items.length === 0 ? (
        <StateFeedback
          variant="empty"
          title="Рецептів не знайдено"
          description="Спробуйте змінити пошуковий запит або скинути фільтри."
          action={
            <Button variant="primary" onClick={handleReset}>
              Скинути фільтри
            </Button>
          }
        />
      ) : (
        <>
          <div className="recipes-page__grid">
            {data.items.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          <Pagination
            currentPage={data.currentPage}
            totalPages={data.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
