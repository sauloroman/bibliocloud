import type { LoanEntity } from '../../../domain/entities/loan.entity';
import { NotFoundError } from '../../../domain/errors/domain.error';
import { LoanRepository } from '../../../domain/repositories/loan.repository';

export class GetLoanByIdUseCase {
  constructor(private readonly loanRepository: LoanRepository) {}

  public async execute(id: string): Promise<LoanEntity> {
    const loan = await this.loanRepository.findById(id);

    if (!loan) {
      throw new NotFoundError(`Loan with id "${id}" not found.`);
    }

    return loan;
  }
}
