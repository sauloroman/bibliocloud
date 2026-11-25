import type { Loan } from '../../../domain/interfaces/loan.interface';
import type { PaginatedResult, QueryOptions } from '../../../domain/interfaces/query.interface';
import { LoanRepository } from '../../../domain/repositories/loan.repository';

export class SearchLoansUseCase {
  constructor(private readonly loanRepository: LoanRepository) {}

  public execute<K extends keyof Loan = keyof Loan>(
    options?: QueryOptions<Loan, K>
  ): Promise<PaginatedResult<Pick<Loan, K>>> {
    return this.loanRepository.findMany(options);
  }
}
