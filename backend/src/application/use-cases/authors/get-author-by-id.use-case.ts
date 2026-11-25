import type { AuthorEntity } from '../../../domain/entities/author.entity';
import { NotFoundError } from '../../../domain/errors/domain.error';
import { AuthorRepository } from '../../../domain/repositories/author.repository';

export class GetAuthorByIdUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  public async execute(id: string): Promise<AuthorEntity> {
    const author = await this.authorRepository.findById(id);

    if (!author) {
      throw new NotFoundError(`Author with id "${id}" not found.`);
    }

    return author;
  }
}
