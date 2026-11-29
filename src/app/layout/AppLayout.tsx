import { CalendarDays, ChefHat, Heart, Utensils } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { usePlannerStore } from '@/features/planner-state/model/usePlannerStore';
import { ToastContainer } from '@/features/planner-state/ui/ToastContainer';
import { ThemeToggle } from '@/features/theme-toggle/ui/ThemeToggle';
import './AppLayout.scss';

export function AppLayout() {
  const favoritesCount = usePlannerStore((state) => state.favorites.length);
  const mealPlanCount = usePlannerStore((state) => state.mealPlan.length);

  return (
    <div className="app-layout">
      <header className="navbar">
        <div className="container navbar__inner">
          <NavLink to="/" className="navbar__brand">
            <ChefHat size={24} className="navbar__brand-icon" />
            <span>Mise</span>
          </NavLink>

          <nav className="navbar__nav" aria-label="Головна навігація">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              <Utensils size={16} />
              <span>Каталог</span>
            </NavLink>

            <NavLink
              to="/planner"
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              <CalendarDays size={16} />
              <span>Планувальник</span>
              {mealPlanCount > 0 && (
                <span className="navbar__count">{mealPlanCount}</span>
              )}
            </NavLink>

            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              <Heart size={16} />
              <span>Обране</span>
              {favoritesCount > 0 && (
                <span className="navbar__count">{favoritesCount}</span>
              )}
            </NavLink>
          </nav>

          <div className="navbar__actions">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="app-layout__main container">
        <Outlet />
      </main>

      <footer className="app-layout__footer">
        <div className="container app-layout__footer-inner">
          <span>Mise — Recipe Planner &amp; Meal Prep</span>
          <span>Дані рецептів: TheMealDB Public API</span>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}
