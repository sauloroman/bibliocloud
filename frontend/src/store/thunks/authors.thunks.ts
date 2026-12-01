import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { authorService } from '../../services/author.service';
import type {
  Author,
  CreateAuthorPayload,
  UpdateAuthorPayload,
} from '../../types/author.types';
import type { QueryPayload } from '../../types/query.types';
import {
  onAddAuthor,
  onDeleteAuthor,
  onSetAuthors,
  onSetAuthorsError,
  onSetSelectedAuthor,
  onStartLoadingAuthors,
  onStartSavingAuthor,
  onStopSavingAuthor,
  onUpdateAuthor,
} from '../slices/authors.slice';
import type { AppDispatch } from '../store';

export const startGetAuthors = (query: QueryPayload<Author> = {}) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingAuthors());
    try {
      const data = await authorService.getAll(query);
      dispatch(onSetAuthors(data));
    } catch (error) {
      dispatch(onSetAuthorsError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};

export const startGetAuthorById = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingAuthors());
    try {
      const author = await authorService.getById(id);
      dispatch(onSetSelectedAuthor(author));
    } catch (error) {
      dispatch(onSetAuthorsError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};

export const startCreateAuthor = (payload: CreateAuthorPayload) => {
  return async (dispatch: AppDispatch): Promise<Author> => {
    dispatch(onStartSavingAuthor());
    try {
      const created = await authorService.create(payload);
      dispatch(onAddAuthor(created));
      return created;
    } catch (error) {
      dispatch(onStopSavingAuthor());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startUpdateAuthor = (id: string, payload: UpdateAuthorPayload) => {
  return async (dispatch: AppDispatch): Promise<Author> => {
    dispatch(onStartSavingAuthor());
    try {
      const updated = await authorService.update(id, payload);
      dispatch(onUpdateAuthor(updated));
      return updated;
    } catch (error) {
      dispatch(onStopSavingAuthor());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startDeleteAuthor = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartSavingAuthor());
    try {
      await authorService.deleteById(id);
      dispatch(onDeleteAuthor(id));
    } catch (error) {
      dispatch(onStopSavingAuthor());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};
