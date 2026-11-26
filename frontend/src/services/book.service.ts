import { buildQueryParams } from '../api/buildQueryParams';
import { httpClient, type HttpClientAdapter } from '../api/httpClient.adapter';
import type { Book } from '../types/book.types';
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
}

export const bookService = new BookService();
