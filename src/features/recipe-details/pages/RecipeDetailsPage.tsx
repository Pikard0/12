import {
  ArrowLeft,
  ExternalLink,
  Heart,
  PlayCircle,
  ShoppingBasket,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  useRecipeDetailsQuery,
  useRelatedRecipesQuery,
} from '@/entities/recipe/api/recipeQueries';
import { usePlannerStore } from '@/features/planner-state/model/usePlannerStore';
import { RecipeCard } from '@/features/recipe-catalog/ui/RecipeCard';
import { Badge } from '@/shared/ui/Badge/Badge';
import { Button } from '@/shared/ui/Button/Button';
import { StateFeedback } from '@/shared/ui/StateFeedback/StateFeedback';
import { AddToMealPlanForm } from '../ui/AddToMealPlanForm';
import './RecipeDetailsPage.scss';

export default function RecipeDetailsPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: recipe,
    isLoading,
    isError,
    error,
    refetch,
  } = useRecipeDetailsQuery(id);

  const {
    data: relatedRecipes = [],
    isLoading: isRelatedLoading,
  } = useRelatedRecipesQuery(recipe?.category, id);

  const isFavorite = usePlannerStore((state) =>
    state.favorites.some((item) => item.id === id)
  );
  const toggleFavorite = usePlannerStore((state) => state.toggleFavorite);
  const addIngredientsBatch = usePlannerStore((state) => state.addIngredientsBatch);

  if (isLoading) {
    return (
      <StateFeedback
        variant="loading"
        title="Завантажуємо рецепт..."
        description="Готуємо список інгредієнтів та кроки приготування."
      />
    );
  }

  if (isError || !recipe) {
    return (
      <StateFeedback
        variant="error"
        title="Не вдалося завантажити рецепт"
        description={error instanceof Error ? error.message : 'Рецепт не знайдено'}
        onRetry={() => refetch()}
        action={
          <Button variant="outline" onClick={() => navigate('/')}>
            До каталогу
          </Button>
        }
      />
    );
  }

  return (
    <div className="recipe-details">
      <div className="recipe-details__topbar">
        <Link to="/" className="recipe-details__back">
          <ArrowLeft size={17} /> Назад до каталогу
        </Link>
      </div>

      <section className="recipe-details__header">
        <div className="recipe-details__media">
          <img
            src={recipe.thumbnail}
            alt={recipe.title}
            className="recipe-details__image"
          />
        </div>

        <div className="recipe-details__intro">
          <div className="recipe-details__badges">
            <Badge tone="primary">{recipe.category}</Badge>
            <Badge tone="accent">{recipe.area}</Badge>
            {recipe.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} tone="neutral">
                #{tag}
              </Badge>
            ))}
          </div>

          <h1 className="recipe-details__title">{recipe.title}</h1>

          <div className="recipe-details__actions">
            <Button
              variant={isFavorite ? 'primary' : 'outline'}
              onClick={() =>
                toggleFavorite({
                  id: recipe.id,
                  title: recipe.title,
                  thumbnail: recipe.thumbnail,
                  category: recipe.category,
                  area: recipe.area,
                })
              }
              leftIcon={<Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} />}
            >
              {isFavorite ? 'В обраному' : 'Додати в обране'}
            </Button>

            <Button
              variant="secondary"
              onClick={() => addIngredientsBatch(recipe.ingredients)}
              leftIcon={<ShoppingBasket size={17} />}
            >
              Інгредієнти у список покупок
            </Button>
          </div>

          {(recipe.youtubeUrl || recipe.sourceUrl) && (
            <div className="recipe-details__links">
              {recipe.youtubeUrl && (
                <a
                  href={recipe.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="recipe-details__ext-link"
                >
                  <PlayCircle size={16} /> Відеорецепт
                </a>
              )}
              {recipe.sourceUrl && (
                <a
                  href={recipe.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="recipe-details__ext-link"
                >
                  <ExternalLink size={16} /> Оригінал рецепту
                </a>
              )}
            </div>
          )}

          <AddToMealPlanForm
            recipeId={recipe.id}
            title={recipe.title}
            thumbnail={recipe.thumbnail}
          />
        </div>
      </section>

      <section className="recipe-details__content">
        <div className="recipe-details__card">
          <h2 className="recipe-details__section-title">
            Інгредієнти ({recipe.ingredients.length})
          </h2>
          <ul className="recipe-details__ingredients">
            {recipe.ingredients.map((item, idx) => (
              <li key={`${item.name}-${idx}`} className="recipe-details__ingredient">
                <span className="recipe-details__ingredient-name">{item.name}</span>
                <span className="recipe-details__ingredient-measure">{item.measure}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="recipe-details__card">
          <h2 className="recipe-details__section-title">Спосіб приготування</h2>
          <ol className="recipe-details__steps">
            {recipe.steps.map((step, index) => (
              <li key={index} className="recipe-details__step">
                <span className="recipe-details__step-num">{index + 1}</span>
                <p className="recipe-details__step-text">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="recipe-details__related">
        <h2 className="recipe-details__section-title">
          Схожі страви з категорії «{recipe.category}»
        </h2>

        {isRelatedLoading ? (
          <StateFeedback variant="loading" title="Підбираємо схожі страви..." />
        ) : relatedRecipes.length === 0 ? (
          <StateFeedback
            variant="empty"
            title="Схожих страв не знайдено"
            description="Перегляньте інші категорії у головному каталозі."
          />
        ) : (
          <div className="recipe-details__related-grid">
            {relatedRecipes.map((item) => (
              <RecipeCard key={item.id} recipe={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
