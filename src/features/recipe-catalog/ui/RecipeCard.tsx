import { ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { RecipeSummary } from '@/entities/recipe/model/types';
import { usePlannerStore } from '@/features/planner-state/model/usePlannerStore';
import { Badge } from '@/shared/ui/Badge/Badge';
import './RecipeCard.scss';

interface RecipeCardProps {
  recipe: RecipeSummary;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const isFavorite = usePlannerStore((state) =>
    state.favorites.some((item) => item.id === recipe.id)
  );
  const toggleFavorite = usePlannerStore((state) => state.toggleFavorite);

  return (
    <article className="recipe-card">
      <div className="recipe-card__media">
        <Link to={`/recipes/${recipe.id}`} className="recipe-card__image-link">
          <img
            src={recipe.thumbnail}
            alt={recipe.title}
            className="recipe-card__image"
            loading="lazy"
          />
        </Link>
        <button
          type="button"
          className={`recipe-card__fav ${isFavorite ? 'recipe-card__fav--active' : ''}`}
          onClick={() => toggleFavorite(recipe)}
          aria-label={isFavorite ? 'Прибрати з обраного' : 'Додати до обраного'}
          aria-pressed={isFavorite}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="recipe-card__body">
        <div className="recipe-card__badges">
          {recipe.category && <Badge tone="primary">{recipe.category}</Badge>}
          {recipe.area && <Badge tone="neutral">{recipe.area}</Badge>}
        </div>

        <h3 className="recipe-card__title">
          <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
        </h3>

        <Link to={`/recipes/${recipe.id}`} className="recipe-card__cta">
          Переглянути рецепт <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
