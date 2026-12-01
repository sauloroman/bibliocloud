import { ClockAlert, Loader2, Plus } from 'lucide-react';
import { useMemo } from 'react';
import { AlertBanner } from '../components/common/AlertBanner';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { DataTable } from '../components/common/DataTable';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { LoanFormModal } from '../components/loans/LoanFormModal';
import { ReturnLoanModal } from '../components/loans/ReturnLoanModal';
import { getLoanColumns } from '../components/loans/loanColumns';
import { useLoansPage } from '../hooks/useLoansPage';
import type { LoanStatus } from '../types/loan.types';

export const LoansPage = () => {
  const {
    loans,
    students,
    books,
    studentMap,
    bookMap,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    isSyncingOverdue,
    errorMessage,
    overdueFeedback,
    searchTerm,
    statusFilter,
    sort,
    formModal,
    returnModal,
    deleteDialog,
    setPage,
    handleSearchChange,
    handleStatusChange,
    handleToggleSort,
    handleSaveLoan,
    handleReturnLoanItems,
    handleMarkOverdue,
    clearOverdueFeedback,
    handleConfirmDelete,
  } = useLoansPage();

  const columns = useMemo(
    () =>
      getLoanColumns({
        studentMap,
        bookMap,
        onReturn: returnModal.open,
        onEdit: formModal.open,
        onDelete: deleteDialog.requestConfirm,
      }),
    [studentMap, bookMap, returnModal.open, formModal.open, deleteDialog.requestConfirm]
  );

  const deleteStudentName = deleteDialog.target
    ? studentMap[deleteDialog.target.studentId]?.fullName ?? deleteDialog.target.studentId
    : '';

  return (
    <section>
      <PageHeader
        title="Historial de Préstamos"
        description="Seguimiento de préstamos activos, devoluciones parciales, completadas y vencidas."
        totalLabel={`${total} préstamos`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isSyncingOverdue}
              onClick={handleMarkOverdue}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              {isSyncingOverdue ? (
                <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
              ) : (
                <ClockAlert className="h-4 w-4 text-amber-600" />
              )}
              Marcar vencidos
            </button>

            <button
              type="button"
              onClick={() => formModal.open()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Nuevo préstamo
            </button>
          </div>
        }
      />

      {overdueFeedback && (
        <div className="mb-4">
          <AlertBanner
            variant={overdueFeedback.variant}
            message={overdueFeedback.message}
            onClose={clearOverdueFeedback}
          />
        </div>
      )}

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

      <LoanFormModal
        isOpen={formModal.isOpen}
        loan={formModal.selectedItem}
        students={students}
        books={books}
        studentMap={studentMap}
        bookMap={bookMap}
        isSaving={isSaving}
        onClose={formModal.close}
        onSubmit={handleSaveLoan}
      />

      <ReturnLoanModal
        isOpen={returnModal.isOpen}
        loan={returnModal.selectedItem}
        studentMap={studentMap}
        bookMap={bookMap}
        isSaving={isSaving}
        onClose={returnModal.close}
        onSubmit={handleReturnLoanItems}
      />

      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Eliminar préstamo"
        message={`¿Seguro que deseas eliminar el préstamo de "${deleteStudentName}"? Solo pueden eliminarse préstamos con todos los libros devueltos.`}
        isLoading={deleteDialog.isConfirming}
        errorMessage={deleteDialog.errorMessage}
        onConfirm={handleConfirmDelete}
        onCancel={deleteDialog.cancel}
      />
    </section>
  );
};
