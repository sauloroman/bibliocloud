import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { bookService } from '../../services/book.service';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../../types/book.types';
import type { QueryPayload } from '../../types/query.types';
import {
  onAddBook,
  onDeleteBook,
  onSetBooks,
  onSetBooksError,
  onSetSelectedBook,
  onStartLoadingBooks,
  onStartSavingBook,
  onStopSavingBook,
  onUpdateBook,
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

export const startCreateBook = (payload: CreateBookPayload) => {
  return async (dispatch: AppDispatch): Promise<Book> => {
    dispatch(onStartSavingBook());
    try {
      const created = await bookService.create(payload);
      dispatch(onAddBook(created));
      return created;
    } catch (error) {
      dispatch(onStopSavingBook());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startUpdateBook = (id: string, payload: UpdateBookPayload) => {
  return async (dispatch: AppDispatch): Promise<Book> => {
    dispatch(onStartSavingBook());
    try {
      const updated = await bookService.update(id, payload);
      dispatch(onUpdateBook(updated));
      return updated;
    } catch (error) {
      dispatch(onStopSavingBook());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startDeleteBook = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartSavingBook());
    try {
      await bookService.deleteById(id);
      dispatch(onDeleteBook(id));
    } catch (error) {
      dispatch(onStopSavingBook());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};
