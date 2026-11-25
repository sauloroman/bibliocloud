import { LoanEntity } from '../../../domain/entities/loan.entity';
import { LoanRepository } from '../../../domain/repositories/loan.repository';

export class MarkOverdueLoansUseCase {
  constructor(private readonly loanRepository: LoanRepository) {}

  public async execute(referenceDate: Date = new Date()): Promise<{
    updatedCount: number;
    loans: LoanEntity[];
  }> {
    const overdueCandidates = await this.loanRepository.findEntities({
      status: { in: ['active', 'partial'] },
      dueDate: { lt: referenceDate },
    });

    const updatedLoans: LoanEntity[] = [];

    for (const loan of overdueCandidates) {
      const updated = LoanEntity.fromObject({
        id: loan.id,
        studentId: loan.studentId,
        loanDate: loan.loanDate,
        dueDate: loan.dueDate,
        status: 'overdue',
        items: loan.items,
        notes: loan.notes,
      });

      updatedLoans.push(await this.loanRepository.update(updated));
    }

    return {
      updatedCount: updatedLoans.length,
      loans: updatedLoans,
    };
  }
}
