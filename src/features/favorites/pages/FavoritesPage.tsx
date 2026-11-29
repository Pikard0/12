import { CheckSquare, Heart, ShoppingBasket, Square, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePlannerStore } from '@/features/planner-state/model/usePlannerStore';
import { RecipeCard } from '@/features/recipe-catalog/ui/RecipeCard';
import { Button } from '@/shared/ui/Button/Button';
import { StateFeedback } from '@/shared/ui/StateFeedback/StateFeedback';
import { ShoppingItemForm } from '../ui/ShoppingItemForm';
import './FavoritesPage.scss';

export default function FavoritesPage() {
  const favorites = usePlannerStore((state) => state.favorites);
  const shoppingList = usePlannerStore((state) => state.shoppingList);
  const toggleShoppingItem = usePlannerStore((state) => state.toggleShoppingItem);
  const removeShoppingItem = usePlannerStore((state) => state.removeShoppingItem);
  const clearCheckedShopping = usePlannerStore((state) => state.clearCheckedShopping);

  const hasChecked = shoppingList.some((item) => item.checked);

  return (
    <div className="favorites-page">
      <header className="favorites-page__header">
        <h1 className="favorites-page__title">Обране та список покупок</h1>
        <p className="favorites-page__subtitle">
          Ваші збережені рецепти та інгредієнти, які потрібно придбати.
        </p>
      </header>

      <section className="favorites-page__shopping" aria-label="Список покупок">
        <div className="favorites-page__section-head">
          <h2 className="favorites-page__section-title">
            <ShoppingBasket size={20} /> Список покупок ({shoppingList.length})
          </h2>

          {hasChecked && (
            <Button variant="outline" size="sm" onClick={clearCheckedShopping}>
              Прибрати куплені
            </Button>
          )}
        </div>

        <ShoppingItemForm />

        {shoppingList.length === 0 ? (
          <StateFeedback
            variant="empty"
            title="Список покупок порожній"
            description="Додайте продукти вручну вище або на сторінці будь-якого рецепту натисніть «Інгредієнти у список покупок»."
          />
        ) : (
          <ul className="favorites-page__shop-list">
            {shoppingList.map((item) => (
              <li
                key={item.id}
                className={`favorites-page__shop-item ${
                  item.checked ? 'favorites-page__shop-item--checked' : ''
                }`}
              >
                <button
                  type="button"
                  className="favorites-page__shop-toggle"
                  onClick={() => toggleShoppingItem(item.id)}
                  aria-pressed={item.checked}
                >
                  {item.checked ? (
                    <CheckSquare size={18} className="favorites-page__check-icon" />
                  ) : (
                    <Square size={18} />
                  )}
                  <span className="favorites-page__shop-name">{item.name}</span>
                  <span className="favorites-page__shop-measure">{item.measure}</span>
                </button>

                <button
                  type="button"
                  className="favorites-page__shop-remove"
                  onClick={() => removeShoppingItem(item.id)}
                  aria-label={`Видалити ${item.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="favorites-page__saved" aria-label="Обрані рецепти">
        <h2 className="favorites-page__section-title">
          <Heart size={20} /> Збережені рецепти ({favorites.length})
        </h2>

        {favorites.length === 0 ? (
          <StateFeedback
            variant="empty"
            title="Обраних рецептів ще немає"
            description="Натисніть іконку серця на будь-якій картці рецепту, щоб зберегти його тут."
            action={
              <Link to="/">
                <Button variant="primary">Відкрити каталог</Button>
              </Link>
            }
          />
        ) : (
          <div className="favorites-page__grid">
            {favorites.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
