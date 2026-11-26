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
    onSetAuthorsError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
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
  onSetAuthorsError,
  onClearAuthorsError,
} = authorsSlice.actions;
