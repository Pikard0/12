import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import { usePlannerStore } from '../model/usePlannerStore';
import './ToastContainer.scss';

export function ToastContainer() {
  const toasts = usePlannerStore((state) => state.toasts);
  const dismissToast = usePlannerStore((state) => state.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.tone}`} role="status">
          <span className="toast__icon" aria-hidden="true">
            {toast.tone === 'success' && <CheckCircle2 size={18} />}
            {toast.tone === 'info' && <Info size={18} />}
            {toast.tone === 'error' && <AlertCircle size={18} />}
          </span>
          <span className="toast__text">{toast.text}</span>
          <button
            type="button"
            className="toast__close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Закрити сповіщення"
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
