import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearLoansError } from '../store/slices/loans.slice';
import { startGetLoanById, startGetLoans } from '../store/thunks/loans.thunks';
import type { Loan } from '../types/loan.types';
import type { QueryPayload } from '../types/query.types';

export const useLoansStore = () => {
  const dispatch = useAppDispatch();
  const { loans, selectedLoan, total, page, limit, totalPages, isLoading, errorMessage } =
    useAppSelector((state) => state.loans);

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
    errorMessage,
    startLoadingLoans,
    startLoadingLoanById,
    clearLoansError,
  };
};
