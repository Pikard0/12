import type { ReactNode } from 'react';
import { AlertTriangle, RefreshCw, UtensilsCrossed } from 'lucide-react';
import { Button } from '../Button/Button';
import './StateFeedback.scss';

interface StateFeedbackProps {
  variant: 'loading' | 'error' | 'empty';
  title?: string;
  description?: string;
  onRetry?: () => void;
  action?: ReactNode;
}

export function StateFeedback({
  variant,
  title,
  description,
  onRetry,
  action,
}: StateFeedbackProps) {
  if (variant === 'loading') {
    return (
      <div className="state-feedback state-feedback--loading" role="status" aria-live="polite">
        <div className="state-feedback__spinner" aria-hidden="true" />
        <p className="state-feedback__title">{title ?? 'Завантаження даних...'}</p>
        {description && <p className="state-feedback__desc">{description}</p>}
      </div>
    );
  }

  if (variant === 'error') {
    return (
      <div className="state-feedback state-feedback--error" role="alert">
        <div className="state-feedback__icon state-feedback__icon--error">
          <AlertTriangle size={28} />
        </div>
        <h3 className="state-feedback__title">{title ?? 'Не вдалося завантажити дані'}</h3>
        <p className="state-feedback__desc">
          {description ?? 'Перевірте з’єднання з мережею та спробуйте ще раз.'}
        </p>
        {onRetry && (
          <Button variant="primary" leftIcon={<RefreshCw size={16} />} onClick={onRetry}>
            Повторити спробу
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="state-feedback state-feedback--empty">
      <div className="state-feedback__icon">
        <UtensilsCrossed size={28} />
      </div>
      <h3 className="state-feedback__title">{title ?? 'Нічого не знайдено'}</h3>
      {description && <p className="state-feedback__desc">{description}</p>}
      {action && <div className="state-feedback__action">{action}</div>}
    </div>
  );
}
