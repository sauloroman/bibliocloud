import { Pencil, RotateCcw, Trash2 } from 'lucide-react';
import type { Loan } from '../../types/loan.types';

interface LoanTableActionsProps {
  loan: Loan;
  onReturn: (loan: Loan) => void;
  onEdit: (loan: Loan) => void;
  onDelete: (loan: Loan) => void;
}

export const LoanTableActions = ({
  loan,
  onReturn,
  onEdit,
  onDelete,
}: LoanTableActionsProps) => {
  const isReturned = loan.status === 'returned';
  const hasPendingItems = loan.items.some((item) => !item.returned);

  return (
    <div className="inline-flex items-center justify-end gap-1">
      <button
        type="button"
        disabled={isReturned || !hasPendingItems}
        onClick={() => onReturn(loan)}
        title="Registrar devolución"
        aria-label={`Devolver ejemplares del préstamo ${loan.id}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <RotateCcw className="h-4 w-4" />
      </button>

      <button
        type="button"
        disabled={isReturned}
        onClick={() => onEdit(loan)}
        title="Editar préstamo"
        aria-label={`Editar préstamo ${loan.id}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Pencil className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => onDelete(loan)}
        title="Eliminar préstamo"
        aria-label={`Eliminar préstamo ${loan.id}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};
