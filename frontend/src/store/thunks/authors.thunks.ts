import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { authorService } from '../../services/author.service';
import type { Author } from '../../types/author.types';
import type { QueryPayload } from '../../types/query.types';
import {
  onSetAuthors,
  onSetAuthorsError,
  onSetSelectedAuthor,
  onStartLoadingAuthors,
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
