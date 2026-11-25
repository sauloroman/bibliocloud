import { BookEntity } from '../../../domain/entities/book.entity';
import { LoanEntity } from '../../../domain/entities/loan.entity';
import { BusinessRuleError, NotFoundError } from '../../../domain/errors/domain.error';
import { BookRepository } from '../../../domain/repositories/book.repository';
import { LoanRepository } from '../../../domain/repositories/loan.repository';
import { StudentRepository } from '../../../domain/repositories/student.repository';
import type { CreateLoanDto } from '../../dtos/loan.dto';

export class CreateLoanUseCase {
  constructor(
    private readonly loanRepository: LoanRepository,
    private readonly studentRepository: StudentRepository,
    private readonly bookRepository: BookRepository
  ) {}

  public async execute(dto: CreateLoanDto): Promise<LoanEntity> {
    const loanDate = dto.loanDate ?? new Date();
    if (dto.dueDate <= loanDate) {
      throw new BusinessRuleError('Loan dueDate must be after loanDate.');
    }

    const student = await this.studentRepository.findById(dto.studentId);
    if (!student) {
      throw new NotFoundError(`Student with id "${dto.studentId}" not found.`);
    }

    if (student.status === 'suspended') {
      throw new BusinessRuleError(
        `Student "${student.fullName}" (${student.enrollmentCode}) is suspended and cannot request loans.`
      );
    }

    const pendingLoans = await this.loanRepository.findEntities({
      studentId: student.id,
      status: { in: ['active', 'partial', 'overdue'] },
    });

    const now = new Date();
    const hasOverdueLoan = pendingLoans.some(
      (loan) => loan.status === 'overdue' || loan.dueDate < now
    );
    if (hasOverdueLoan) {
      throw new BusinessRuleError(
        `Student "${student.fullName}" has overdue loans and must return them before requesting a new loan.`
      );
    }

    const uniqueBookIds = [...new Set(dto.bookIds)];
    const activeBorrowedBookIds = new Set(
      pendingLoans.flatMap((loan) =>
        loan.items.filter((item) => !item.returned).map((item) => item.bookId)
      )
    );

    for (const bookId of uniqueBookIds) {
      if (activeBorrowedBookIds.has(bookId)) {
        throw new BusinessRuleError(
          `Student "${student.fullName}" already has book "${bookId}" on loan.`
        );
      }
    }

    const books = await this.bookRepository.findEntities({
      id: { in: uniqueBookIds },
    });

    if (books.length !== uniqueBookIds.length) {
      const foundIds = new Set(books.map((book) => book.id));
      const missingIds = uniqueBookIds.filter((id) => !foundIds.has(id));
      throw new NotFoundError(`Book(s) not found: ${missingIds.join(', ')}.`);
    }

    for (const book of books) {
      if (book.availableCopies < 1) {
        throw new BusinessRuleError(`Book "${book.title}" has no available copies.`);
      }
    }

    const loan = LoanEntity.create({
      studentId: student.id,
      bookIds: uniqueBookIds,
      loanDate,
      dueDate: dto.dueDate,
      notes: dto.notes,
    });

    const updatedBooks: BookEntity[] = [];
    try {
      for (const book of books) {
        const updatedBook = BookEntity.create({
          id: book.id,
          title: book.title,
          code: book.code,
          authorIds: book.authorIds,
          categories: book.categories,
          publishedYear: book.publishedYear,
          totalCopies: book.totalCopies,
          availableCopies: book.availableCopies - 1,
          location: book.location,
          createdAt: book.createdAt,
        });

        await this.bookRepository.update(updatedBook);
        updatedBooks.push(book);
      }

      return await this.loanRepository.create(loan);
    } catch (error) {
      for (const originalBook of updatedBooks) {
        await this.bookRepository.update(originalBook).catch(() => undefined);
      }
      throw error;
    }
  }
}
