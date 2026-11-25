import { LoanDatasource } from '../../domain/datasources/loan.datasource';
import { LoanEntity } from '../../domain/entities/loan.entity';
import type { Loan } from '../../domain/interfaces/loan.interface';
import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../../domain/interfaces/query.interface';
import { LoanRepository } from '../../domain/repositories/loan.repository';

export class LoanRepositoryImpl extends LoanRepository {
  constructor(private readonly datasource: LoanDatasource) {
    super();
  }

  public create(loan: LoanEntity): Promise<LoanEntity> {
    return this.datasource.create(loan);
  }

  public findById(id: string): Promise<LoanEntity | null> {
    return this.datasource.findById(id);
  }

  public findOne(filters: FilterCriteria<Loan>): Promise<LoanEntity | null> {
    return this.datasource.findOne(filters);
  }

  public findEntities(filters?: FilterCriteria<Loan>): Promise<LoanEntity[]> {
    return this.datasource.findEntities(filters);
  }

  public findMany<K extends keyof Loan = keyof Loan>(
    options?: QueryOptions<Loan, K>
  ): Promise<PaginatedResult<Pick<Loan, K>>> {
    return this.datasource.findMany(options);
  }

  public update(loan: LoanEntity): Promise<LoanEntity> {
    return this.datasource.update(loan);
  }

  public deleteById(id: string): Promise<boolean> {
    return this.datasource.deleteById(id);
  }
}
