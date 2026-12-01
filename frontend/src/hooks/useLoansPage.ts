import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  CreateLoanPayload,
  Loan,
  LoanStatus,
  ReturnLoanItemsPayload,
  UpdateLoanPayload,
} from '../types/loan.types';
import type { FilterCriteria } from '../types/query.types';
import { useBooksStore } from './useBooksStore';
import { useConfirmDialog } from './useConfirmDialog';
import { useLoansStore } from './useLoansStore';
import { useModal } from './useModal';
import { useQueryControls } from './useQueryControls';
import { useStudentsStore } from './useStudentsStore';

export const useLoansPage = () => {
  const {
    loans,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    startLoadingLoans,
    startSavingLoan,
    startReturningLoanItems,
    startEditingLoan,
    startSyncingOverdueLoans,
    startRemovingLoan,
  } = useLoansStore();
  const { students, startLoadingStudents } = useStudentsStore();
  const { books, startLoadingBooks } = useBooksStore();

  const [statusFilter, setStatusFilter] = useState<LoanStatus | ''>('');
  const [overdueFeedback, setOverdueFeedback] = useState<{
    variant: 'success' | 'info' | 'error';
    message: string;
  } | null>(null);
  const [isSyncingOverdue, setIsSyncingOverdue] = useState(false);

  const formModal = useModal<Loan>('loan-form');
  const returnModal = useModal<Loan>('loan-return');
  const deleteDialog = useConfirmDialog<Loan>('loan-delete');

  const {
    searchTerm,
    debouncedSearch,
    page: currentPage,
    limit,
    sort,
    setPage,
    resetPage,
    handleSearchChange,
    handleToggleSort,
  } = useQueryControls<Loan>({
    initialSort: { field: 'dueDate', direction: 'asc' },
    initialLimit: 10,
  });

  const refreshBookAvailability = useCallback(() => {
    return startLoadingBooks({
      columns: ['id', 'title', 'availableCopies'],
      limit: 100,
    });
  }, [startLoadingBooks]);

  useEffect(() => {
    startLoadingStudents({
      columns: ['id', 'fullName', 'enrollmentCode', 'status'],
      limit: 100,
    });
    refreshBookAvailability();
  }, [startLoadingStudents, refreshBookAvailability]);

  const studentMap = useMemo(() => {
    return students.reduce<Record<string, { fullName: string; enrollmentCode: string }>>(
      (acc, student) => {
        acc[student.id] = {
          fullName: student.fullName,
          enrollmentCode: student.enrollmentCode,
        };
        return acc;
      },
      {}
    );
  }, [students]);

  const bookMap = useMemo(() => {
    return books.reduce<Record<string, string>>((acc, book) => {
      acc[book.id] = book.title;
      return acc;
    }, {});
  }, [books]);

  const matchingStudentIds = useMemo(() => {
    if (!debouncedSearch) return undefined;

    const term = debouncedSearch.toLowerCase();
    return students
      .filter(
        (student) =>
          student.fullName.toLowerCase().includes(term) ||
          student.enrollmentCode.toLowerCase().includes(term)
      )
      .map((student) => student.id);
  }, [debouncedSearch, students]);

  useEffect(() => {
    const filters: FilterCriteria<Loan> = {};

    if (statusFilter) {
      filters.status = statusFilter;
    }

    if (matchingStudentIds !== undefined) {
      filters.studentId = { in: matchingStudentIds };
    }

    startLoadingLoans({
      filters,
      sort: sort ? [sort] : undefined,
      page: currentPage,
      limit,
    });
  }, [matchingStudentIds, statusFilter, sort, currentPage, limit, startLoadingLoans]);

  const handleStatusChange = useCallback(
    (status: LoanStatus | '') => {
      setStatusFilter(status);
      resetPage();
    },
    [resetPage]
  );

  const handleSaveLoan = useCallback(
    async (payload: CreateLoanPayload | UpdateLoanPayload) => {
      if (formModal.selectedItem) {
        await startEditingLoan(
          formModal.selectedItem.id,
          payload as UpdateLoanPayload
        );
      } else {
        await startSavingLoan(payload as CreateLoanPayload);
        await refreshBookAvailability();
      }
      formModal.close();
    },
    [formModal, startEditingLoan, startSavingLoan, refreshBookAvailability]
  );

  const handleReturnLoanItems = useCallback(
    async (payload: ReturnLoanItemsPayload) => {
      if (!returnModal.selectedItem) return;

      await startReturningLoanItems(returnModal.selectedItem.id, payload);
      await refreshBookAvailability();
      returnModal.close();
    },
    [returnModal, startReturningLoanItems, refreshBookAvailability]
  );

  const handleMarkOverdue = useCallback(async () => {
    setOverdueFeedback(null);
    setIsSyncingOverdue(true);

    try {
      const result = await startSyncingOverdueLoans();
      if (result.updatedCount > 0) {
        setOverdueFeedback({
          variant: 'success',
          message: `Se marcaron ${result.updatedCount} préstamo(s) como vencido(s).`,
        });
      } else {
        setOverdueFeedback({
          variant: 'info',
          message: 'No hay préstamos vencidos pendientes por actualizar.',
        });
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudieron actualizar los préstamos vencidos.';
      setOverdueFeedback({ variant: 'error', message });
    } finally {
      setIsSyncingOverdue(false);
    }
  }, [startSyncingOverdueLoans]);

  const clearOverdueFeedback = useCallback(() => {
    setOverdueFeedback(null);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    return deleteDialog.confirm(async (loan) => {
      await startRemovingLoan(loan.id);
      await refreshBookAvailability();
    });
  }, [deleteDialog, startRemovingLoan, refreshBookAvailability]);

  return {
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
  };
};
