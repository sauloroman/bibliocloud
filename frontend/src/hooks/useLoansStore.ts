import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearLoansError } from '../store/slices/loans.slice';
import {
  startCreateLoan,
  startDeleteLoan,
  startGetLoanById,
  startGetLoans,
  startMarkOverdueLoans,
  startReturnLoanItems,
  startUpdateLoan,
} from '../store/thunks/loans.thunks';
import type {
  CreateLoanPayload,
  Loan,
  ReturnLoanItemsPayload,
  UpdateLoanPayload,
} from '../types/loan.types';
import type { QueryPayload } from '../types/query.types';

export const useLoansStore = () => {
  const dispatch = useAppDispatch();
  const {
    loans,
    selectedLoan,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
  } = useAppSelector((state) => state.loans);

  const startLoadingLoans = useCallback(
    (query?: QueryPayload<Loan>) => {
      return dispatch(startGetLoans(query));
    },
    [dispatch]
  );

  const startLoadingLoanById = useCallback(
    (id: string) => {
      return dispatch(startGetLoanById(id));
    },
    [dispatch]
  );

  const startSavingLoan = useCallback(
    (payload: CreateLoanPayload) => {
      return dispatch(startCreateLoan(payload));
    },
    [dispatch]
  );

  const startReturningLoanItems = useCallback(
    (id: string, payload: ReturnLoanItemsPayload) => {
      return dispatch(startReturnLoanItems(id, payload));
    },
    [dispatch]
  );

  const startEditingLoan = useCallback(
    (id: string, payload: UpdateLoanPayload) => {
      return dispatch(startUpdateLoan(id, payload));
    },
    [dispatch]
  );

  const startSyncingOverdueLoans = useCallback(() => {
    return dispatch(startMarkOverdueLoans());
  }, [dispatch]);

  const startRemovingLoan = useCallback(
    (id: string) => {
      return dispatch(startDeleteLoan(id));
    },
    [dispatch]
  );

  const clearLoansError = useCallback(() => {
    dispatch(onClearLoansError());
  }, [dispatch]);

  return {
    loans,
    selectedLoan,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    startLoadingLoans,
    startLoadingLoanById,
    startSavingLoan,
    startReturningLoanItems,
    startEditingLoan,
    startSyncingOverdueLoans,
    startRemovingLoan,
    clearLoansError,
  };
};
