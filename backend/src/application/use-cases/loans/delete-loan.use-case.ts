import { BusinessRuleError, NotFoundError } from '../../../domain/errors/domain.error';
import { LoanRepository } from '../../../domain/repositories/loan.repository';

export class DeleteLoanUseCase {
  constructor(private readonly loanRepository: LoanRepository) {}

  public async execute(id: string): Promise<{ deleted: true; id: string }> {
    const existing = await this.loanRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`Loan with id "${id}" not found.`);
    }

    const hasPendingItems = existing.items.some((item) => !item.returned);
    if (hasPendingItems) {
      throw new BusinessRuleError(
        'Cannot delete a loan that still has unreturned books.'
      );
    }

    await this.loanRepository.deleteById(id);
    return { deleted: true, id };
  }
}
