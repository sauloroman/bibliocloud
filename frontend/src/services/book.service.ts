import { buildQueryParams } from '../api/buildQueryParams';
import { httpClient, type HttpClientAdapter } from '../api/httpClient.adapter';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../types/book.types';
import type { PaginatedResult, QueryPayload } from '../types/query.types';

export class BookService {
  private readonly http: HttpClientAdapter;

  constructor(http: HttpClientAdapter = httpClient) {
    this.http = http;
  }

  public getAll<K extends keyof Book = keyof Book>(
    query: QueryPayload<Book, K> = {}
  ): Promise<PaginatedResult<Pick<Book, K>>> {
    return this.http.get<PaginatedResult<Pick<Book, K>>>('/books', {
      params: buildQueryParams(query),
    });
  }

  public getById(id: string): Promise<Book> {
    return this.http.get<Book>(`/books/${id}`);
  }

  public create(payload: CreateBookPayload): Promise<Book> {
    return this.http.post<Book>('/books', payload);
  }

  public update(id: string, payload: UpdateBookPayload): Promise<Book> {
    return this.http.patch<Book>(`/books/${id}`, payload);
  }

  public deleteById(id: string): Promise<{ deleted: boolean; id: string }> {
    return this.http.delete<{ deleted: boolean; id: string }>(`/books/${id}`);
  }
}

export const bookService = new BookService();
