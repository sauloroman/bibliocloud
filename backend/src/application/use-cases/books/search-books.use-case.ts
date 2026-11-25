import type { Book } from '../../../domain/interfaces/book.interface';
import type { PaginatedResult, QueryOptions } from '../../../domain/interfaces/query.interface';
import { BookRepository } from '../../../domain/repositories/book.repository';

export class SearchBooksUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  public execute<K extends keyof Book = keyof Book>(
    options?: QueryOptions<Book, K>
  ): Promise<PaginatedResult<Pick<Book, K>>> {
    return this.bookRepository.findMany(options);
  }
}
