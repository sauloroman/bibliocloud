import { ConflictError, NotFoundError } from '../../../domain/errors/domain.error';
import { BookRepository } from '../../../domain/repositories/book.repository';
import { LoanRepository } from '../../../domain/repositories/loan.repository';

export class DeleteBookUseCase {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly loanRepository: LoanRepository
  ) {}

  public async execute(id: string): Promise<{ deleted: true; id: string }> {
    const book = await this.bookRepository.findById(id);
    if (!book) {
      throw new NotFoundError(`Book with id "${id}" not found.`);
    }

    const pendingLoans = await this.loanRepository.findEntities({
      status: { in: ['active', 'partial', 'overdue'] },
    });

    const isOnActiveLoan = pendingLoans.some((loan) =>
      loan.items.some((item) => item.bookId === id && !item.returned)
    );

    if (isOnActiveLoan) {
      throw new ConflictError(
        `Cannot delete book "${book.title}" because it has copies currently on loan.`
      );
    }

    await this.bookRepository.deleteById(id);
    return { deleted: true, id };
  }
}
