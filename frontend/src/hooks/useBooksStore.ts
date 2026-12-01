import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearBooksError } from '../store/slices/books.slice';
import {
  startCreateBook,
  startDeleteBook,
  startGetBookById,
  startGetBooks,
  startUpdateBook,
} from '../store/thunks/books.thunks';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../types/book.types';
import type { QueryPayload } from '../types/query.types';

export const useBooksStore = () => {
  const dispatch = useAppDispatch();
  const {
    books,
    selectedBook,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
  } = useAppSelector((state) => state.books);

  const startLoadingBooks = useCallback(
    (query?: QueryPayload<Book>) => {
      return dispatch(startGetBooks(query));
    },
    [dispatch]
  );

  const startLoadingBookById = useCallback(
    (id: string) => {
      return dispatch(startGetBookById(id));
    },
    [dispatch]
  );

  const startSavingBook = useCallback(
    (payload: CreateBookPayload) => {
      return dispatch(startCreateBook(payload));
    },
    [dispatch]
  );

  const startEditingBook = useCallback(
    (id: string, payload: UpdateBookPayload) => {
      return dispatch(startUpdateBook(id, payload));
    },
    [dispatch]
  );

  const startRemovingBook = useCallback(
    (id: string) => {
      return dispatch(startDeleteBook(id));
    },
    [dispatch]
  );

  const clearBooksError = useCallback(() => {
    dispatch(onClearBooksError());
  }, [dispatch]);

  return {
    books,
    selectedBook,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    startLoadingBooks,
    startLoadingBookById,
    startSavingBook,
    startEditingBook,
    startRemovingBook,
    clearBooksError,
  };
};
