import { buildQueryParams } from '../api/buildQueryParams';
import { httpClient, type HttpClientAdapter } from '../api/httpClient.adapter';
import type {
  CreateLoanPayload,
  Loan,
  MarkOverdueResult,
  ReturnLoanItemsPayload,
  UpdateLoanPayload,
} from '../types/loan.types';
import type { PaginatedResult, QueryPayload } from '../types/query.types';

export class LoanService {
  private readonly http: HttpClientAdapter;

  constructor(http: HttpClientAdapter = httpClient) {
    this.http = http;
  }

  public getAll<K extends keyof Loan = keyof Loan>(
    query: QueryPayload<Loan, K> = {}
  ): Promise<PaginatedResult<Pick<Loan, K>>> {
    return this.http.get<PaginatedResult<Pick<Loan, K>>>('/loans', {
      params: buildQueryParams(query),
    });
  }

  public getById(id: string): Promise<Loan> {
    return this.http.get<Loan>(`/loans/${id}`);
  }

  public create(payload: CreateLoanPayload): Promise<Loan> {
    return this.http.post<Loan>('/loans', payload);
  }

  public returnItems(id: string, payload: ReturnLoanItemsPayload): Promise<Loan> {
    return this.http.patch<Loan>(`/loans/${id}/return`, payload);
  }

  public update(id: string, payload: UpdateLoanPayload): Promise<Loan> {
    return this.http.patch<Loan>(`/loans/${id}`, payload);
  }

  public markOverdue(): Promise<MarkOverdueResult> {
    return this.http.post<MarkOverdueResult>('/loans/mark-overdue');
  }

  public deleteById(id: string): Promise<{ deleted: boolean; id: string }> {
    return this.http.delete<{ deleted: boolean; id: string }>(`/loans/${id}`);
  }
}

export const loanService = new LoanService();
