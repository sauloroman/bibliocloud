import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Author } from '../../types/author.types';
import type { PaginatedResult } from '../../types/query.types';

export interface AuthorsState {
  authors: Author[];
  selectedAuthor: Author | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string | null;
}

const initialState: AuthorsState = {
  authors: [],
  selectedAuthor: null,
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 0,
  isLoading: false,
  isSaving: false,
  errorMessage: null,
};

export const authorsSlice = createSlice({
  name: 'authors',
  initialState,
  reducers: {
    onStartLoadingAuthors: (state) => {
      state.isLoading = true;
      state.errorMessage = null;
    },
    onSetAuthors: (state, { payload }: PayloadAction<PaginatedResult<Author>>) => {
      state.authors = payload.data;
      state.total = payload.total;
      state.page = payload.page;
      state.limit = payload.limit;
      state.totalPages = payload.totalPages;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onSetSelectedAuthor: (state, { payload }: PayloadAction<Author | null>) => {
      state.selectedAuthor = payload;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onStartSavingAuthor: (state) => {
      state.isSaving = true;
    },
    onStopSavingAuthor: (state) => {
      state.isSaving = false;
    },
    onAddAuthor: (state, { payload }: PayloadAction<Author>) => {
      state.authors.unshift(payload);
      state.total += 1;
      state.isSaving = false;
    },
    onUpdateAuthor: (state, { payload }: PayloadAction<Author>) => {
      state.authors = state.authors.map((author) =>
        author.id === payload.id ? payload : author
      );
      if (state.selectedAuthor?.id === payload.id) {
        state.selectedAuthor = payload;
      }
      state.isSaving = false;
    },
    onDeleteAuthor: (state, { payload }: PayloadAction<string>) => {
      state.authors = state.authors.filter((author) => author.id !== payload);
      state.total = Math.max(0, state.total - 1);
      if (state.selectedAuthor?.id === payload) {
        state.selectedAuthor = null;
      }
      state.isSaving = false;
    },
    onSetAuthorsError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
      state.isSaving = false;
      state.errorMessage = payload;
    },
    onClearAuthorsError: (state) => {
      state.errorMessage = null;
    },
  },
});

export const {
  onStartLoadingAuthors,
  onSetAuthors,
  onSetSelectedAuthor,
  onStartSavingAuthor,
  onStopSavingAuthor,
  onAddAuthor,
  onUpdateAuthor,
  onDeleteAuthor,
  onSetAuthorsError,
  onClearAuthorsError,
} = authorsSlice.actions;
