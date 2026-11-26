import { buildQueryParams } from '../api/buildQueryParams';
import { httpClient, type HttpClientAdapter } from '../api/httpClient.adapter';
import type { Author } from '../types/author.types';
import type { PaginatedResult, QueryPayload } from '../types/query.types';

export class AuthorService {
  private readonly http: HttpClientAdapter;

  constructor(http: HttpClientAdapter = httpClient) {
    this.http = http;
  }

  public getAll<K extends keyof Author = keyof Author>(
    query: QueryPayload<Author, K> = {}
  ): Promise<PaginatedResult<Pick<Author, K>>> {
    return this.http.get<PaginatedResult<Pick<Author, K>>>('/authors', {
      params: buildQueryParams(query),
    });
  }

  public getById(id: string): Promise<Author> {
    return this.http.get<Author>(`/authors/${id}`);
  }
}

export const authorService = new AuthorService();
