import { ConflictError, NotFoundError } from '../../../domain/errors/domain.error';
import { LoanRepository } from '../../../domain/repositories/loan.repository';
import { StudentRepository } from '../../../domain/repositories/student.repository';

export class DeleteStudentUseCase {
  constructor(
    private readonly studentRepository: StudentRepository,
    private readonly loanRepository: LoanRepository
  ) {}

  public async execute(id: string): Promise<{ deleted: true; id: string }> {
    const student = await this.studentRepository.findById(id);
    if (!student) {
      throw new NotFoundError(`Student with id "${id}" not found.`);
    }

    const pendingLoans = await this.loanRepository.findEntities({
      studentId: id,
      status: { in: ['active', 'partial', 'overdue'] },
    });

    if (pendingLoans.length > 0) {
      throw new ConflictError(
        `Cannot delete student "${student.fullName}" because they have active or overdue loans.`
      );
    }

    await this.studentRepository.deleteById(id);
    return { deleted: true, id };
  }
}
