import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { loanService } from '../../services/loan.service';
import type {
  CreateLoanPayload,
  Loan,
  MarkOverdueResult,
  ReturnLoanItemsPayload,
  UpdateLoanPayload,
} from '../../types/loan.types';
import type { QueryPayload } from '../../types/query.types';
import {
  onAddLoan,
  onDeleteLoan,
  onSetLoans,
  onSetLoansError,
  onSetSelectedLoan,
  onStartLoadingLoans,
  onStartSavingLoan,
  onStopSavingLoan,
  onUpdateLoan,
  onUpdateManyLoans,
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

export const startCreateLoan = (payload: CreateLoanPayload) => {
  return async (dispatch: AppDispatch): Promise<Loan> => {
    dispatch(onStartSavingLoan());
    try {
      const created = await loanService.create(payload);
      dispatch(onAddLoan(created));
      return created;
    } catch (error) {
      dispatch(onStopSavingLoan());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startReturnLoanItems = (id: string, payload: ReturnLoanItemsPayload) => {
  return async (dispatch: AppDispatch): Promise<Loan> => {
    dispatch(onStartSavingLoan());
    try {
      const updated = await loanService.returnItems(id, payload);
      dispatch(onUpdateLoan(updated));
      return updated;
    } catch (error) {
      dispatch(onStopSavingLoan());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startUpdateLoan = (id: string, payload: UpdateLoanPayload) => {
  return async (dispatch: AppDispatch): Promise<Loan> => {
    dispatch(onStartSavingLoan());
    try {
      const updated = await loanService.update(id, payload);
      dispatch(onUpdateLoan(updated));
      return updated;
    } catch (error) {
      dispatch(onStopSavingLoan());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startMarkOverdueLoans = () => {
  return async (dispatch: AppDispatch): Promise<MarkOverdueResult> => {
    dispatch(onStartSavingLoan());
    try {
      const result = await loanService.markOverdue();
      dispatch(onUpdateManyLoans(result.loans));
      return result;
    } catch (error) {
      dispatch(onStopSavingLoan());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startDeleteLoan = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartSavingLoan());
    try {
      await loanService.deleteById(id);
      dispatch(onDeleteLoan(id));
    } catch (error) {
      dispatch(onStopSavingLoan());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};
