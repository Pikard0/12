import { Moon, Sun } from 'lucide-react';
import { Button } from '@/shared/ui/Button/Button';
import { useThemeStore } from '../model/useThemeStore';

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const isDark = theme === 'dark';

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
      title={isDark ? 'Світла тема' : 'Темна тема'}
      leftIcon={isDark ? <Sun size={18} /> : <Moon size={18} />}
    >
      {isDark ? 'Світла' : 'Темна'}
    </Button>
  );
}
