import { LoanEntity } from '../../../domain/entities/loan.entity';
import { BusinessRuleError, NotFoundError } from '../../../domain/errors/domain.error';
import { LoanRepository } from '../../../domain/repositories/loan.repository';
import type { UpdateLoanDto } from '../../dtos/loan.dto';

export class UpdateLoanUseCase {
  constructor(private readonly loanRepository: LoanRepository) {}

  public async execute(dto: UpdateLoanDto): Promise<LoanEntity> {
    const existing = await this.loanRepository.findById(dto.id);
    if (!existing) {
      throw new NotFoundError(`Loan with id "${dto.id}" not found.`);
    }

    if (existing.status === 'returned' && (dto.dueDate !== undefined || dto.status !== undefined)) {
      throw new BusinessRuleError('Cannot modify dueDate or status of a returned loan.');
    }

    const nextDueDate = dto.dueDate ?? existing.dueDate;
    if (nextDueDate <= existing.loanDate) {
      throw new BusinessRuleError('Loan dueDate must be after loanDate.');
    }

    const nextStatus = dto.status ?? existing.status;
    const nextNotes = dto.notes === null ? undefined : (dto.notes ?? existing.notes);

    const updatedLoan = LoanEntity.fromObject({
      id: existing.id,
      studentId: existing.studentId,
      loanDate: existing.loanDate,
      dueDate: nextDueDate,
      status: nextStatus,
      items: existing.items,
      notes: nextNotes,
    });

    return this.loanRepository.update(updatedLoan);
  }
}
