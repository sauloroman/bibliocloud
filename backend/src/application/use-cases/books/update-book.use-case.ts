import { BookEntity } from '../../../domain/entities/book.entity';
import {
  BusinessRuleError,
  ConflictError,
  NotFoundError,
} from '../../../domain/errors/domain.error';
import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { BookRepository } from '../../../domain/repositories/book.repository';
import type { UpdateBookDto } from '../../dtos/book.dto';

export class UpdateBookUseCase {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly authorRepository: AuthorRepository
  ) {}

  public async execute(dto: UpdateBookDto): Promise<BookEntity> {
    const existing = await this.bookRepository.findById(dto.id);
    if (!existing) {
      throw new NotFoundError(`Book with id "${dto.id}" not found.`);
    }

    const nextPublishedYear = dto.publishedYear ?? existing.publishedYear;
    if (nextPublishedYear > new Date().getFullYear()) {
      throw new BusinessRuleError(
        `Book publishedYear (${nextPublishedYear}) cannot be in the future.`
      );
    }

    const nextCode = dto.code ?? existing.code;
    if (nextCode !== existing.code) {
      const codeOwner = await this.bookRepository.findOne({ code: nextCode });
      if (codeOwner && codeOwner.id !== existing.id) {
        throw new ConflictError(`Book with ISBN code "${nextCode}" already exists.`);
      }
    }

    const nextAuthorIds = dto.authorIds ? [...new Set(dto.authorIds)] : existing.authorIds;
    if (dto.authorIds) {
      const existingAuthors = await this.authorRepository.findEntities({
        id: { in: nextAuthorIds },
      });
      if (existingAuthors.length !== nextAuthorIds.length) {
        const foundIds = new Set(existingAuthors.map((author) => author.id));
        const missingIds = nextAuthorIds.filter((id) => !foundIds.has(id));
        throw new NotFoundError(`Author(s) not found: ${missingIds.join(', ')}.`);
      }
    }

    const loanedCopies = existing.totalCopies - existing.availableCopies;
    const nextTotalCopies = dto.totalCopies ?? existing.totalCopies;
    let nextAvailableCopies: number;

    if (dto.availableCopies !== undefined) {
      nextAvailableCopies = dto.availableCopies;
    } else if (dto.totalCopies !== undefined) {
      if (nextTotalCopies < loanedCopies) {
        throw new BusinessRuleError(
          `Cannot reduce totalCopies below currently loaned copies (${loanedCopies}).`
        );
      }
      nextAvailableCopies = nextTotalCopies - loanedCopies;
    } else {
      nextAvailableCopies = existing.availableCopies;
    }

    const nextLocation = {
      aisle: dto.location?.aisle ?? existing.location.aisle,
      shelf: dto.location?.shelf ?? existing.location.shelf,
    };

    const updatedBook = BookEntity.create({
      id: existing.id,
      title: dto.title ?? existing.title,
      code: nextCode,
      authorIds: nextAuthorIds,
      categories: dto.categories ?? existing.categories,
      publishedYear: nextPublishedYear,
      totalCopies: nextTotalCopies,
      availableCopies: nextAvailableCopies,
      location: nextLocation,
      createdAt: existing.createdAt,
    });

    return this.bookRepository.update(updatedBook);
  }
}
