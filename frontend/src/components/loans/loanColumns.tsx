import type { Loan } from '../../types/loan.types';
import { formatDisplayDate } from '../../utils/date.utils';
import type { TableColumn } from '../common/DataTable';
import { LoanItemsList } from './LoanItemsList';
import { LoanStatusBadge } from './LoanStatusBadge';
import { LoanTableActions } from './LoanTableActions';

interface GetLoanColumnsOptions {
  studentMap: Record<string, { fullName: string; enrollmentCode: string }>;
  bookMap: Record<string, string>;
  onReturn: (loan: Loan) => void;
  onEdit: (loan: Loan) => void;
  onDelete: (loan: Loan) => void;
}

export const getLoanColumns = ({
  studentMap,
  bookMap,
  onReturn,
  onEdit,
  onDelete,
}: GetLoanColumnsOptions): TableColumn<Loan>[] => [
  {
    key: 'studentId',
    label: 'Alumno',
    render: (loan) => {
      const student = studentMap[loan.studentId];
      if (!student) return <span className="font-mono text-xs">{loan.studentId}</span>;

      return (
        <div>
          <p className="font-medium text-slate-900">{student.fullName}</p>
          <p className="font-mono text-xs text-slate-400">{student.enrollmentCode}</p>
        </div>
      );
    },
  },
  {
    key: 'items',
    label: 'Ejemplares prestados',
    render: (loan) => <LoanItemsList items={loan.items} bookMap={bookMap} />,
  },
  {
    key: 'loanDate',
    label: 'Préstamo',
    sortField: 'loanDate',
    render: (loan) => formatDisplayDate(loan.loanDate),
  },
  {
    key: 'dueDate',
    label: 'Fecha límite',
    sortField: 'dueDate',
    render: (loan) => formatDisplayDate(loan.dueDate),
  },
  {
    key: 'status',
    label: 'Estado',
    sortField: 'status',
    render: (loan) => <LoanStatusBadge status={loan.status} />,
  },
  {
    key: 'notes',
    label: 'Notas',
    render: (loan) => (
      <p className="max-w-xs truncate text-xs text-slate-500">{loan.notes ?? '—'}</p>
    ),
  },
  {
    key: 'actions',
    label: 'Acciones',
    className: 'text-right',
    render: (loan) => (
      <LoanTableActions
        loan={loan}
        onReturn={onReturn}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    ),
  },
];
