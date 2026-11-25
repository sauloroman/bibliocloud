import type { LoanEntity } from '../../domain/entities/loan.entity';
import type { Loan } from '../../domain/interfaces/loan.interface';
import type { PaginatedResult, QueryOptions } from '../../domain/interfaces/query.interface';
import type { CreateLoanDto, ReturnLoanItemsDto, UpdateLoanDto } from '../dtos/loan.dto';
import type { CreateLoanUseCase } from '../use-cases/loans/create-loan.use-case';
import type { DeleteLoanUseCase } from '../use-cases/loans/delete-loan.use-case';
import type { GetLoanByIdUseCase } from '../use-cases/loans/get-loan-by-id.use-case';
import type { MarkOverdueLoansUseCase } from '../use-cases/loans/mark-overdue-loans.use-case';
import type { ReturnLoanItemsUseCase } from '../use-cases/loans/return-loan-items.use-case';
import type { SearchLoansUseCase } from '../use-cases/loans/search-loans.use-case';
import type { UpdateLoanUseCase } from '../use-cases/loans/update-loan.use-case';

export interface LoanServiceDependencies {
  createLoan: CreateLoanUseCase;
  returnLoanItems: ReturnLoanItemsUseCase;
  searchLoans: SearchLoansUseCase;
  getLoanById: GetLoanByIdUseCase;
  updateLoan: UpdateLoanUseCase;
  markOverdueLoans: MarkOverdueLoansUseCase;
  deleteLoan: DeleteLoanUseCase;
}

export class LoanService {
  private readonly createLoanUseCase: CreateLoanUseCase;
  private readonly returnLoanItemsUseCase: ReturnLoanItemsUseCase;
  private readonly searchLoansUseCase: SearchLoansUseCase;
  private readonly getLoanByIdUseCase: GetLoanByIdUseCase;
  private readonly updateLoanUseCase: UpdateLoanUseCase;
  private readonly markOverdueLoansUseCase: MarkOverdueLoansUseCase;
  private readonly deleteLoanUseCase: DeleteLoanUseCase;

  constructor(deps: LoanServiceDependencies) {
    this.createLoanUseCase = deps.createLoan;
    this.returnLoanItemsUseCase = deps.returnLoanItems;
    this.searchLoansUseCase = deps.searchLoans;
    this.getLoanByIdUseCase = deps.getLoanById;
    this.updateLoanUseCase = deps.updateLoan;
    this.markOverdueLoansUseCase = deps.markOverdueLoans;
    this.deleteLoanUseCase = deps.deleteLoan;
  }

  public create(dto: CreateLoanDto): Promise<LoanEntity> {
    return this.createLoanUseCase.execute(dto);
  }

  public returnItems(dto: ReturnLoanItemsDto): Promise<LoanEntity> {
    return this.returnLoanItemsUseCase.execute(dto);
  }

  public search<K extends keyof Loan = keyof Loan>(
    options?: QueryOptions<Loan, K>
  ): Promise<PaginatedResult<Pick<Loan, K>>> {
    return this.searchLoansUseCase.execute(options);
  }

  public getById(id: string): Promise<LoanEntity> {
    return this.getLoanByIdUseCase.execute(id);
  }

  public update(dto: UpdateLoanDto): Promise<LoanEntity> {
    return this.updateLoanUseCase.execute(dto);
  }

  public markOverdue(): Promise<{ updatedCount: number; loans: LoanEntity[] }> {
    return this.markOverdueLoansUseCase.execute();
  }

  public deleteById(id: string): Promise<{ deleted: true; id: string }> {
    return this.deleteLoanUseCase.execute(id);
  }
}
