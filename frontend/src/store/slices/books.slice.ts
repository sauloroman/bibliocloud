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
    onSetBooksError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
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
  onSetBooksError,
  onClearBooksError,
} = booksSlice.actions;
