import { useMemo } from 'react';
import { DataTable, type TableColumn } from '../components/common/DataTable';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { LoanItemsList } from '../components/loans/LoanItemsList';
import { LoanStatusBadge } from '../components/loans/LoanStatusBadge';
import { useLoansPage } from '../hooks/useLoansPage';
import type { Loan, LoanStatus } from '../types/loan.types';

const formatDate = (value: string) => {
  return new Date(value).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const LoansPage = () => {
  const {
    loans,
    studentMap,
    bookMap,
    total,
    page,
    totalPages,
    isLoading,
    errorMessage,
    searchTerm,
    statusFilter,
    sort,
    setPage,
    handleSearchChange,
    handleStatusChange,
    handleToggleSort,
  } = useLoansPage();

  const columns = useMemo<TableColumn<Loan>[]>(
    () => [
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
        render: (loan) => formatDate(loan.loanDate),
      },
      {
        key: 'dueDate',
        label: 'Fecha límite',
        sortField: 'dueDate',
        render: (loan) => formatDate(loan.dueDate),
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
    ],
    [studentMap, bookMap]
  );

  return (
    <section>
      <PageHeader
        title="Historial de Préstamos"
        description="Seguimiento de préstamos activos, devoluciones parciales, completadas y vencidas."
        totalLabel={`${total} préstamos`}
      />

      <SearchBar
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Buscar por nombre o matrícula del alumno..."
      >
        <select
          value={statusFilter}
          onChange={(e) => handleStatusChange(e.target.value as LoanStatus | '')}
          aria-label="Filtrar por estado del préstamo"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          <option value="active">Activos</option>
          <option value="partial">Parciales</option>
          <option value="overdue">Vencidos</option>
          <option value="returned">Devueltos</option>
        </select>
      </SearchBar>

      <DataTable
        columns={columns}
        data={loans}
        rowKey={(loan) => loan.id}
        isLoading={isLoading}
        errorMessage={errorMessage}
        emptyMessage="No se encontraron préstamos."
        sort={sort}
        onSortChange={handleToggleSort}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        total={total}
        onPageChange={setPage}
      />
    </section>
  );
};
