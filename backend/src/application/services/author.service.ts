import type { AuthorEntity } from '../../domain/entities/author.entity';
import type { Author } from '../../domain/interfaces/author.interface';
import type { PaginatedResult, QueryOptions } from '../../domain/interfaces/query.interface';
import type { CreateAuthorDto, UpdateAuthorDto } from '../dtos/author.dto';
import type { CreateAuthorUseCase } from '../use-cases/authors/create-author.use-case';
import type { DeleteAuthorUseCase } from '../use-cases/authors/delete-author.use-case';
import type { GetAuthorByIdUseCase } from '../use-cases/authors/get-author-by-id.use-case';
import type { SearchAuthorsUseCase } from '../use-cases/authors/search-authors.use-case';
import type { UpdateAuthorUseCase } from '../use-cases/authors/update-author.use-case';

export interface AuthorServiceDependencies {
  createAuthor: CreateAuthorUseCase;
  searchAuthors: SearchAuthorsUseCase;
  getAuthorById: GetAuthorByIdUseCase;
  updateAuthor: UpdateAuthorUseCase;
  deleteAuthor: DeleteAuthorUseCase;
}

export class AuthorService {
  private readonly createAuthorUseCase: CreateAuthorUseCase;
  private readonly searchAuthorsUseCase: SearchAuthorsUseCase;
  private readonly getAuthorByIdUseCase: GetAuthorByIdUseCase;
  private readonly updateAuthorUseCase: UpdateAuthorUseCase;
  private readonly deleteAuthorUseCase: DeleteAuthorUseCase;

  constructor(deps: AuthorServiceDependencies) {
    this.createAuthorUseCase = deps.createAuthor;
    this.searchAuthorsUseCase = deps.searchAuthors;
    this.getAuthorByIdUseCase = deps.getAuthorById;
    this.updateAuthorUseCase = deps.updateAuthor;
    this.deleteAuthorUseCase = deps.deleteAuthor;
  }

  public create(dto: CreateAuthorDto): Promise<AuthorEntity> {
    return this.createAuthorUseCase.execute(dto);
  }

  public search<K extends keyof Author = keyof Author>(
    options?: QueryOptions<Author, K>
  ): Promise<PaginatedResult<Pick<Author, K>>> {
    return this.searchAuthorsUseCase.execute(options);
  }

  public getById(id: string): Promise<AuthorEntity> {
    return this.getAuthorByIdUseCase.execute(id);
  }

  public update(dto: UpdateAuthorDto): Promise<AuthorEntity> {
    return this.updateAuthorUseCase.execute(dto);
  }

  public deleteById(id: string): Promise<{ deleted: true; id: string }> {
    return this.deleteAuthorUseCase.execute(id);
  }
}
