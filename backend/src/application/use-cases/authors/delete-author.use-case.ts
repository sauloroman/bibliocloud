import { ConflictError, NotFoundError } from '../../../domain/errors/domain.error';
import { AuthorRepository } from '../../../domain/repositories/author.repository';
import { BookRepository } from '../../../domain/repositories/book.repository';

export class DeleteAuthorUseCase {
  constructor(
    private readonly authorRepository: AuthorRepository,
    private readonly bookRepository: BookRepository
  ) {}

  public async execute(id: string): Promise<{ deleted: true; id: string }> {
    const author = await this.authorRepository.findById(id);
    if (!author) {
      throw new NotFoundError(`Author with id "${id}" not found.`);
    }

    const books = await this.bookRepository.findEntities({ authorIds: id });
    if (books.length > 0) {
      throw new ConflictError(
        `Cannot delete author "${author.fullName}" because they are assigned to ${books.length} book(s).`
      );
    }

    await this.authorRepository.deleteById(id);
    return { deleted: true, id };
  }
}
