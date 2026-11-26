import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearBooksError } from '../store/slices/books.slice';
import { startGetBookById, startGetBooks } from '../store/thunks/books.thunks';
import type { Book } from '../types/book.types';
import type { QueryPayload } from '../types/query.types';

export const useBooksStore = () => {
  const dispatch = useAppDispatch();
  const { books, selectedBook, total, page, limit, totalPages, isLoading, errorMessage } =
    useAppSelector((state) => state.books);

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
    errorMessage,
    startLoadingBooks,
    startLoadingBookById,
    clearBooksError,
  };
};
