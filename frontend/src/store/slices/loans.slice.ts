import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Loan } from '../../types/loan.types';
import type { PaginatedResult } from '../../types/query.types';

export interface LoansState {
  loans: Loan[];
  selectedLoan: Loan | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  errorMessage: string | null;
}

const initialState: LoansState = {
  loans: [],
  selectedLoan: null,
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 0,
  isLoading: false,
  errorMessage: null,
};

export const loansSlice = createSlice({
  name: 'loans',
  initialState,
  reducers: {
    onStartLoadingLoans: (state) => {
      state.isLoading = true;
      state.errorMessage = null;
    },
    onSetLoans: (state, { payload }: PayloadAction<PaginatedResult<Loan>>) => {
      state.loans = payload.data;
      state.total = payload.total;
      state.page = payload.page;
      state.limit = payload.limit;
      state.totalPages = payload.totalPages;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onSetSelectedLoan: (state, { payload }: PayloadAction<Loan | null>) => {
      state.selectedLoan = payload;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onSetLoansError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
      state.errorMessage = payload;
    },
    onClearLoansError: (state) => {
      state.errorMessage = null;
    },
  },
});

export const {
  onStartLoadingLoans,
  onSetLoans,
  onSetSelectedLoan,
  onSetLoansError,
  onClearLoansError,
} = loansSlice.actions;
