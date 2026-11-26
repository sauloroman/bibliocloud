import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { loanService } from '../../services/loan.service';
import type { Loan } from '../../types/loan.types';
import type { QueryPayload } from '../../types/query.types';
import {
  onSetLoans,
  onSetLoansError,
  onSetSelectedLoan,
  onStartLoadingLoans,
} from '../slices/loans.slice';
import type { AppDispatch } from '../store';

export const startGetLoans = (query: QueryPayload<Loan> = {}) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingLoans());
    try {
      const data = await loanService.getAll(query);
      dispatch(onSetLoans(data));
    } catch (error) {
      dispatch(onSetLoansError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};

export const startGetLoanById = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingLoans());
    try {
      const loan = await loanService.getById(id);
      dispatch(onSetSelectedLoan(loan));
    } catch (error) {
      dispatch(onSetLoansError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};
