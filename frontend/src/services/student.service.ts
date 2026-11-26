import { buildQueryParams } from '../api/buildQueryParams';
import { httpClient, type HttpClientAdapter } from '../api/httpClient.adapter';
import type { PaginatedResult, QueryPayload } from '../types/query.types';
import type { Student } from '../types/student.types';

export class StudentService {
  private readonly http: HttpClientAdapter;

  constructor(http: HttpClientAdapter = httpClient) {
    this.http = http;
  }

  public getAll<K extends keyof Student = keyof Student>(
    query: QueryPayload<Student, K> = {}
  ): Promise<PaginatedResult<Pick<Student, K>>> {
    return this.http.get<PaginatedResult<Pick<Student, K>>>('/students', {
      params: buildQueryParams(query),
    });
  }

  public getById(id: string): Promise<Student> {
    return this.http.get<Student>(`/students/${id}`);
  }
}

export const studentService = new StudentService();
