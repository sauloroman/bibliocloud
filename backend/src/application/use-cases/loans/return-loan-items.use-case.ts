import { BookEntity } from '../../../domain/entities/book.entity';
import { LoanEntity } from '../../../domain/entities/loan.entity';
import { BusinessRuleError, NotFoundError } from '../../../domain/errors/domain.error';
import type { LoanStatus } from '../../../domain/interfaces/loan.interface';
import { BookRepository } from '../../../domain/repositories/book.repository';
import { LoanRepository } from '../../../domain/repositories/loan.repository';
import type { ReturnLoanItemsDto } from '../../dtos/loan.dto';

export class ReturnLoanItemsUseCase {
  constructor(
    private readonly loanRepository: LoanRepository,
    private readonly bookRepository: BookRepository
  ) { }

  public async execute(dto: ReturnLoanItemsDto): Promise<LoanEntity> {
    const loan = await this.loanRepository.findById(dto.loanId);

    if (!loan) {
      throw new NotFoundError(`Loan with id "${dto.loanId}" not found.`);
    }

    if (loan.status === 'returned') {
      throw new BusinessRuleError('This loan is already completely returned.');
    }

    const returnDate = dto.returnDate ?? new Date();
    if (returnDate < loan.loanDate) {
      throw new BusinessRuleError('returnDate cannot be earlier than loanDate.');
    }

    const seenBookIds = new Set<string>();
    for (const entry of dto.items) {
      if (seenBookIds.has(entry.bookId)) {
        throw new BusinessRuleError(`Duplicate bookId "${entry.bookId}" in return request.`);
      }
      seenBookIds.add(entry.bookId);

      const loanItem = loan.items.find((item) => item.bookId === entry.bookId);
      if (!loanItem) {
        throw new BusinessRuleError(`Book "${entry.bookId}" is not part of this loan.`);
      }
      if (loanItem.returned) {
        throw new BusinessRuleError(`Book "${entry.bookId}" was already returned.`);
      }
    }

    const returnMap = new Map(dto.items.map((entry) => [entry.bookId, entry.condition]));

    const nextItems = loan.items.map((item) => {
      const condition = returnMap.get(item.bookId);
      if (!condition) return item;

      return {
        bookId: item.bookId,
        returned: true,
        returnDate,
        conditionOnReturn: condition,
      };
    });

    const allReturned = nextItems.every((item) => item.returned);
    let nextStatus: LoanStatus;
    if (allReturned) {
      nextStatus = 'returned';
    } else {
      nextStatus = returnDate > loan.dueDate ? 'overdue' : 'partial';
    }

    const nextNotes = dto.notes === null ? undefined : (dto.notes ?? loan.notes);

    const updatedLoan = LoanEntity.fromObject({
      id: loan.id,
      studentId: loan.studentId,
      loanDate: loan.loanDate,
      dueDate: loan.dueDate,
      status: nextStatus,
      items: nextItems,
      notes: nextNotes,
    });

    const returnedBookIds = [...seenBookIds];
    const books = await this.bookRepository.findEntities({
      id: { in: returnedBookIds },
    });

    for (const book of books) {
      if (book.availableCopies < book.totalCopies) {
        const updatedBook = BookEntity.create({
          id: book.id,
          title: book.title,
          code: book.code,
          authorIds: book.authorIds,
          categories: book.categories,
          publishedYear: book.publishedYear,
          totalCopies: book.totalCopies,
          availableCopies: book.availableCopies + 1,
          location: book.location,
          createdAt: book.createdAt,
        });
        await this.bookRepository.update(updatedBook);
      }
    }

    return this.loanRepository.update(updatedLoan);
  }
}
