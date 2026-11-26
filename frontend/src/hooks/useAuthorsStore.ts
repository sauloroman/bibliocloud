import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearAuthorsError } from '../store/slices/authors.slice';
import { startGetAuthorById, startGetAuthors } from '../store/thunks/authors.thunks';
import type { Author } from '../types/author.types';
import type { QueryPayload } from '../types/query.types';

export const useAuthorsStore = () => {
  const dispatch = useAppDispatch();
  const { authors, selectedAuthor, total, page, limit, totalPages, isLoading, errorMessage } =
    useAppSelector((state) => state.authors);

  const startLoadingAuthors = useCallback(
    (query?: QueryPayload<Author>) => {
      return dispatch(startGetAuthors(query));
    },
    [dispatch]
  );

  const startLoadingAuthorById = useCallback(
    (id: string) => {
      return dispatch(startGetAuthorById(id));
    },
    [dispatch]
  );

  const clearAuthorsError = useCallback(() => {
    dispatch(onClearAuthorsError());
  }, [dispatch]);

  return {
    authors,
    selectedAuthor,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    errorMessage,
    startLoadingAuthors,
    startLoadingAuthorById,
    clearAuthorsError,
  };
};
