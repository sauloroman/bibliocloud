import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { bookService } from '../../services/book.service';
import type { Book } from '../../types/book.types';
import type { QueryPayload } from '../../types/query.types';
import {
  onSetBooks,
  onSetBooksError,
  onSetSelectedBook,
  onStartLoadingBooks,
} from '../slices/books.slice';
import type { AppDispatch } from '../store';

export const startGetBooks = (query: QueryPayload<Book> = {}) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingBooks());
    try {
      const data = await bookService.getAll(query);
      dispatch(onSetBooks(data));
    } catch (error) {
      dispatch(onSetBooksError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};

export const startGetBookById = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingBooks());
    try {
      const book = await bookService.getById(id);
      dispatch(onSetSelectedBook(book));
    } catch (error) {
      dispatch(onSetBooksError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};
