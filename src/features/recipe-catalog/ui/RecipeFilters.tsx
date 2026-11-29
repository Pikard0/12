import { RotateCcw, Search } from 'lucide-react';
import { useAreasQuery, useCategoriesQuery } from '@/entities/category/api/categoryQueries';
import type { SortOrder } from '@/shared/types/common';
import { Button } from '@/shared/ui/Button/Button';
import './RecipeFilters.scss';

interface RecipeFiltersProps {
  search: string;
  category: string;
  area: string;
  sort: SortOrder;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onAreaChange: (value: string) => void;
  onSortChange: (value: SortOrder) => void;
  onReset: () => void;
}

export function RecipeFilters({
  search,
  category,
  area,
  sort,
  onSearchChange,
  onCategoryChange,
  onAreaChange,
  onSortChange,
  onReset,
}: RecipeFiltersProps) {
  const { data: categories = [] } = useCategoriesQuery();
  const { data: areas = [] } = useAreasQuery();

  const hasActiveFilters = Boolean(search || category || area || sort !== 'asc');

  return (
    <section className="recipe-filters" aria-label="Фільтрація та пошук рецептів">
      <div className="recipe-filters__search-wrap">
        <Search size={17} className="recipe-filters__search-icon" aria-hidden="true" />
        <input
          type="search"
          className="recipe-filters__input"
          placeholder="Пошук рецепту за назвою (напр. Pasta, Curry)..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Пошук рецепту"
        />
      </div>

      <div className="recipe-filters__controls">
        <select
          className="recipe-filters__select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Фільтр за категорією"
        >
          <option value="">Усі категорії</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          className="recipe-filters__select"
          value={area}
          onChange={(e) => onAreaChange(e.target.value)}
          aria-label="Фільтр за кухнею світу"
        >
          <option value="">Усі кухні світу</option>
          {areas.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          className="recipe-filters__select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          aria-label="Сортування"
        >
          <option value="asc">Назва: А → Я</option>
          <option value="desc">Назва: Я → А</option>
        </select>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            leftIcon={<RotateCcw size={15} />}
          >
            Скинути
          </Button>
        )}
      </div>
    </section>
  );
}
