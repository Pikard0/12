import { CalendarDays, Check, Clock, Trash2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  useCustomRecipesQuery,
  useDeleteCustomRecipeMutation,
  useToggleCustomRecipeMutation,
} from '@/entities/recipe/api/recipeQueries';
import {
  DAYS_OF_WEEK,
  MEAL_SLOT_LABELS,
  usePlannerStore,
} from '@/features/planner-state/model/usePlannerStore';
import { Badge } from '@/shared/ui/Badge/Badge';
import { Button } from '@/shared/ui/Button/Button';
import { StateFeedback } from '@/shared/ui/StateFeedback/StateFeedback';
import { CustomRecipeForm } from '../ui/CustomRecipeForm';
import './PlannerPage.scss';

export default function PlannerPage() {
  const mealPlan = usePlannerStore((state) => state.mealPlan);
  const removeMealPlanEntry = usePlannerStore((state) => state.removeMealPlanEntry);
  const clearMealPlan = usePlannerStore((state) => state.clearMealPlan);
  const addToast = usePlannerStore((state) => state.addToast);

  const {
    data: customRecipes = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useCustomRecipesQuery();

  const toggleMutation = useToggleCustomRecipeMutation();
  const deleteMutation = useDeleteCustomRecipeMutation();

  const handleDeleteCustom = async (id: string, title: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      addToast(`Рецепт «${title}» видалено`, 'info');
    } catch {
      addToast('Не вдалося видалити рецепт', 'error');
    }
  };

  return (
    <div className="planner-page">
      <header className="planner-page__header">
        <div>
          <h1 className="planner-page__title">Планувальник меню та власні рецепти</h1>
          <p className="planner-page__subtitle">
            Розподіляйте страви по днях тижня та створюйте власну кулінарну книгу.
          </p>
        </div>

        {mealPlan.length > 0 && (
          <Button variant="danger" size="sm" onClick={clearMealPlan}>
            Очистити тижневий план
          </Button>
        )}
      </header>

      <section className="planner-page__section" aria-label="Тижневий план харчування">
        <div className="planner-page__section-head">
          <h2 className="planner-page__section-title">
            <CalendarDays size={20} /> Тижневе меню ({mealPlan.length})
          </h2>
          <Link to="/" className="planner-page__link">
            Обрати страви в каталозі →
          </Link>
        </div>

        {mealPlan.length === 0 ? (
          <StateFeedback
            variant="empty"
            title="Тижневий план порожній"
            description="Відкрийте будь-який рецепт у каталозі та додайте його до потрібного дня тижня."
            action={
              <Link to="/">
                <Button variant="primary">Перейти до рецептів</Button>
              </Link>
            }
          />
        ) : (
          <div className="planner-page__days">
            {DAYS_OF_WEEK.map((day) => {
              const entries = mealPlan.filter((item) => item.day === day);
              return (
                <div key={day} className="planner-page__day-card">
                  <div className="planner-page__day-header">
                    <h3 className="planner-page__day-name">{day}</h3>
                    <Badge tone={entries.length > 0 ? 'primary' : 'neutral'}>
                      {entries.length}
                    </Badge>
                  </div>

                  {entries.length === 0 ? (
                    <p className="planner-page__day-empty">Немає запланованих страв</p>
                  ) : (
                    <ul className="planner-page__entries">
                      {entries.map((entry) => (
                        <li key={entry.id} className="planner-page__entry">
                          {entry.thumbnail && (
                            <img
                              src={entry.thumbnail}
                              alt={entry.title}
                              className="planner-page__entry-thumb"
                            />
                          )}
                          <div className="planner-page__entry-info">
                            <Badge tone="accent">{MEAL_SLOT_LABELS[entry.slot]}</Badge>
                            <Link
                              to={`/recipes/${entry.recipeId}`}
                              className="planner-page__entry-title"
                            >
                              {entry.title}
                            </Link>
                            {entry.note && (
                              <p className="planner-page__entry-note">{entry.note}</p>
                            )}
                          </div>
                          <button
                            type="button"
                            className="planner-page__remove-btn"
                            onClick={() => removeMealPlanEntry(entry.id)}
                            aria-label={`Видалити ${entry.title}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="planner-page__custom" aria-label="Власні рецепти">
        <div className="planner-page__custom-form">
          <CustomRecipeForm />
        </div>

        <div className="planner-page__custom-list">
          <h2 className="planner-page__section-title">
            Мої рецепти ({customRecipes.length})
          </h2>

          {isLoading ? (
            <StateFeedback variant="loading" title="Завантаження власних рецептів..." />
          ) : isError ? (
            <StateFeedback
              variant="error"
              title="Помилка завантаження власних рецептів"
              description={error instanceof Error ? error.message : undefined}
              onRetry={() => refetch()}
            />
          ) : customRecipes.length === 0 ? (
            <StateFeedback
              variant="empty"
              title="У вас ще немає власних рецептів"
              description="Заповніть форму ліворуч, щоб додати свій перший авторський рецепт."
            />
          ) : (
            <div className="planner-page__custom-cards">
              {customRecipes.map((recipe) => (
                <article
                  key={recipe.id}
                  className={`custom-card ${recipe.isCooked ? 'custom-card--cooked' : ''}`}
                >
                  <div className="custom-card__head">
                    <Badge tone="primary">{recipe.category}</Badge>
                    <div className="custom-card__meta">
                      <span>
                        <Clock size={14} /> {recipe.prepMinutes} хв
                      </span>
                      <span>
                        <Users size={14} /> {recipe.servings} порц.
                      </span>
                    </div>
                  </div>

                  <h3 className="custom-card__title">{recipe.title}</h3>

                  <div className="custom-card__block">
                    <strong>Інгредієнти:</strong>
                    <p className="custom-card__text">{recipe.ingredientsText}</p>
                  </div>

                  <div className="custom-card__block">
                    <strong>Приготування:</strong>
                    <p className="custom-card__text">{recipe.instructions}</p>
                  </div>

                  <div className="custom-card__actions">
                    <Button
                      variant={recipe.isCooked ? 'secondary' : 'outline'}
                      size="sm"
                      onClick={() => toggleMutation.mutate(recipe.id)}
                      leftIcon={<Check size={15} />}
                    >
                      {recipe.isCooked ? 'Приготовано' : 'Позначити приготованим'}
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteCustom(recipe.id, recipe.title)}
                      isLoading={
                        deleteMutation.isPending && deleteMutation.variables === recipe.id
                      }
                      leftIcon={<Trash2 size={15} />}
                    >
                      Видалити
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
