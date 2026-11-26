import type { LoanStatus } from '../../types/loan.types';

interface LoanStatusBadgeProps {
  status: LoanStatus;
}

const STATUS_STYLES: Record<LoanStatus, { label: string; className: string }> = {
  active: { label: 'Activo', className: 'bg-sky-50 text-sky-700' },
  partial: { label: 'Parcial', className: 'bg-amber-50 text-amber-700' },
  returned: { label: 'Devuelto', className: 'bg-emerald-50 text-emerald-700' },
  overdue: { label: 'Vencido', className: 'bg-rose-50 text-rose-700' },
};

export const LoanStatusBadge = ({ status }: LoanStatusBadgeProps) => {
  const config = STATUS_STYLES[status];

  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
};
