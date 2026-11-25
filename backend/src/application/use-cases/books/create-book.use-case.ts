import { BookEntity } from '../../../domain/entities/book.entity';
import {
  BusinessRuleError,
  ConflictError,
  NotFoundError,
} from '../../../domain/errors/domain.error';
import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { BookRepository } from '../../../domain/repositories/book.repository';
import type { CreateBookDto } from '../../dtos/book.dto';

export class CreateBookUseCase {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly authorRepository: AuthorRepository
  ) {}

  public async execute(dto: CreateBookDto): Promise<BookEntity> {
    const currentYear = new Date().getFullYear();
    if (dto.publishedYear > currentYear) {
      throw new BusinessRuleError(
        `Book publishedYear (${dto.publishedYear}) cannot be in the future.`
      );
    }

    const existingBook = await this.bookRepository.findOne({ code: dto.code });
    if (existingBook) {
      throw new ConflictError(`Book with ISBN code "${dto.code}" already exists.`);
    }

    const uniqueAuthorIds = [...new Set(dto.authorIds)];
    const existingAuthors = await this.authorRepository.findEntities({
      id: { in: uniqueAuthorIds },
    });

    if (existingAuthors.length !== uniqueAuthorIds.length) {
      const foundIds = new Set(existingAuthors.map((author) => author.id));
      const missingIds = uniqueAuthorIds.filter((id) => !foundIds.has(id));
      throw new NotFoundError(`Author(s) not found: ${missingIds.join(', ')}.`);
    }

    const book = BookEntity.create({
      title: dto.title,
      code: dto.code,
      authorIds: uniqueAuthorIds,
      categories: dto.categories,
      publishedYear: dto.publishedYear,
      totalCopies: dto.totalCopies,
      availableCopies: dto.availableCopies,
      location: dto.location,
    });

    return this.bookRepository.create(book);
  }
}
