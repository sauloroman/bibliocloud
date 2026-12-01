import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearAuthorsError } from '../store/slices/authors.slice';
import {
  startCreateAuthor,
  startDeleteAuthor,
  startGetAuthorById,
  startGetAuthors,
  startUpdateAuthor,
} from '../store/thunks/authors.thunks';
import type {
  Author,
  CreateAuthorPayload,
  UpdateAuthorPayload,
} from '../types/author.types';
import type { QueryPayload } from '../types/query.types';

export const useAuthorsStore = () => {
  const dispatch = useAppDispatch();
  const {
    authors,
    selectedAuthor,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
  } = useAppSelector((state) => state.authors);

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

  const startSavingAuthor = useCallback(
    (payload: CreateAuthorPayload) => {
      return dispatch(startCreateAuthor(payload));
    },
    [dispatch]
  );

  const startEditingAuthor = useCallback(
    (id: string, payload: UpdateAuthorPayload) => {
      return dispatch(startUpdateAuthor(id, payload));
    },
    [dispatch]
  );

  const startRemovingAuthor = useCallback(
    (id: string) => {
      return dispatch(startDeleteAuthor(id));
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
    isSaving,
    errorMessage,
    startLoadingAuthors,
    startLoadingAuthorById,
    startSavingAuthor,
    startEditingAuthor,
    startRemovingAuthor,
    clearAuthorsError,
  };
};
