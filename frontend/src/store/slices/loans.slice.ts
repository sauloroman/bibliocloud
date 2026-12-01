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
  isSaving: boolean;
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
  isSaving: false,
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
    onStartSavingLoan: (state) => {
      state.isSaving = true;
    },
    onStopSavingLoan: (state) => {
      state.isSaving = false;
    },
    onAddLoan: (state, { payload }: PayloadAction<Loan>) => {
      state.loans.unshift(payload);
      state.total += 1;
      state.isSaving = false;
    },
    onUpdateLoan: (state, { payload }: PayloadAction<Loan>) => {
      state.loans = state.loans.map((loan) => (loan.id === payload.id ? payload : loan));
      if (state.selectedLoan?.id === payload.id) {
        state.selectedLoan = payload;
      }
      state.isSaving = false;
    },
    onUpdateManyLoans: (state, { payload }: PayloadAction<Loan[]>) => {
      const updatedMap = new Map(payload.map((loan) => [loan.id, loan]));
      state.loans = state.loans.map((loan) => updatedMap.get(loan.id) ?? loan);
      state.isSaving = false;
    },
    onDeleteLoan: (state, { payload }: PayloadAction<string>) => {
      state.loans = state.loans.filter((loan) => loan.id !== payload);
      state.total = Math.max(0, state.total - 1);
      if (state.selectedLoan?.id === payload) {
        state.selectedLoan = null;
      }
      state.isSaving = false;
    },
    onSetLoansError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
      state.isSaving = false;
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
  onStartSavingLoan,
  onStopSavingLoan,
  onAddLoan,
  onUpdateLoan,
  onUpdateManyLoans,
  onDeleteLoan,
  onSetLoansError,
  onClearLoansError,
} = loansSlice.actions;
