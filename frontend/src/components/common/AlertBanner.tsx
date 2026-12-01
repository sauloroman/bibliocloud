import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

type AlertVariant = 'error' | 'success' | 'info';

interface AlertBannerProps {
  variant?: AlertVariant;
  message: string | null;
  onClose?: () => void;
}

const VARIANT_STYLES: Record<AlertVariant, string> = {
  error: 'border-rose-200 bg-rose-50 text-rose-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  info: 'border-indigo-200 bg-indigo-50 text-indigo-700',
};

export const AlertBanner = ({
  variant = 'error',
  message,
  onClose,
}: AlertBannerProps) => {
  if (!message) return null;

  const Icon =
    variant === 'success' ? CheckCircle2 : variant === 'info' ? Info : AlertCircle;

  return (
    <div
      className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${VARIANT_STYLES[variant]}`}
      role="alert"
    >
      <div className="flex items-start gap-2">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{message}</span>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar alerta"
          className="rounded p-0.5 opacity-70 hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
