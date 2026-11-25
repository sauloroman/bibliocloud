import type { Author } from '../../../domain/interfaces/author.interface';
import type { PaginatedResult, QueryOptions } from '../../../domain/interfaces/query.interface';
import { AuthorRepository } from '../../../domain/repositories/author.repository';

export class SearchAuthorsUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  public execute<K extends keyof Author = keyof Author>(
    options?: QueryOptions<Author, K>
  ): Promise<PaginatedResult<Pick<Author, K>>> {
    return this.authorRepository.findMany(options);
  }
}
