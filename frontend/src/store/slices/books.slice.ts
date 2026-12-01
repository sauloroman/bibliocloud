import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Book } from '../../types/book.types';
import type { PaginatedResult } from '../../types/query.types';

export interface BooksState {
  books: Book[];
  selectedBook: Book | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  isSaving: boolean;
  errorMessage: string | null;
}

const initialState: BooksState = {
  books: [],
  selectedBook: null,
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 0,
  isLoading: false,
  isSaving: false,
  errorMessage: null,
};

export const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    onStartLoadingBooks: (state) => {
      state.isLoading = true;
      state.errorMessage = null;
    },
    onSetBooks: (state, { payload }: PayloadAction<PaginatedResult<Book>>) => {
      state.books = payload.data;
      state.total = payload.total;
      state.page = payload.page;
      state.limit = payload.limit;
      state.totalPages = payload.totalPages;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onSetSelectedBook: (state, { payload }: PayloadAction<Book | null>) => {
      state.selectedBook = payload;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onStartSavingBook: (state) => {
      state.isSaving = true;
    },
    onStopSavingBook: (state) => {
      state.isSaving = false;
    },
    onAddBook: (state, { payload }: PayloadAction<Book>) => {
      state.books.unshift(payload);
      state.total += 1;
      state.isSaving = false;
    },
    onUpdateBook: (state, { payload }: PayloadAction<Book>) => {
      state.books = state.books.map((book) => (book.id === payload.id ? payload : book));
      if (state.selectedBook?.id === payload.id) {
        state.selectedBook = payload;
      }
      state.isSaving = false;
    },
    onDeleteBook: (state, { payload }: PayloadAction<string>) => {
      state.books = state.books.filter((book) => book.id !== payload);
      state.total = Math.max(0, state.total - 1);
      if (state.selectedBook?.id === payload) {
        state.selectedBook = null;
      }
      state.isSaving = false;
    },
    onSetBooksError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
      state.isSaving = false;
      state.errorMessage = payload;
    },
    onClearBooksError: (state) => {
      state.errorMessage = null;
    },
  },
});

export const {
  onStartLoadingBooks,
  onSetBooks,
  onSetSelectedBook,
  onStartSavingBook,
  onStopSavingBook,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onSetBooksError,
  onClearBooksError,
} = booksSlice.actions;
