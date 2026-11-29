import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui/Button/Button';
import { StateFeedback } from '@/shared/ui/StateFeedback/StateFeedback';

export default function NotFoundPage() {
  return (
    <StateFeedback
      variant="empty"
      title="404 — Сторінку не знайдено"
      description="Схоже, такої сторінки не існує або її адресу було змінено."
      action={
        <Link to="/">
          <Button variant="primary">Повернутися до каталогу</Button>
        </Link>
      }
    />
  );
}
