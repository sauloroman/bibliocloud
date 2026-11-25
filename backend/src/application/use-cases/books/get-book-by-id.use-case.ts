import type { BookEntity } from '../../../domain/entities/book.entity';
import { NotFoundError } from '../../../domain/errors/domain.error';
import { BookRepository } from '../../../domain/repositories/book.repository';

export class GetBookByIdUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  public async execute(id: string): Promise<BookEntity> {
    const book = await this.bookRepository.findById(id);

    if (!book) {
      throw new NotFoundError(`Book with id "${id}" not found.`);
    }

    return book;
  }
}
