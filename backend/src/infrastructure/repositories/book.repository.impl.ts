import { BookDatasource } from '../../domain/datasources/book.datasource';
import { BookEntity } from '../../domain/entities/book.entity';
import type { Book } from '../../domain/interfaces/book.interface';
import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../../domain/interfaces/query.interface';
import { BookRepository } from '../../domain/repositories/book.repository';

export class BookRepositoryImpl extends BookRepository {
  constructor(private readonly datasource: BookDatasource) {
    super();
  }

  public create(book: BookEntity): Promise<BookEntity> {
    return this.datasource.create(book);
  }

  public findById(id: string): Promise<BookEntity | null> {
    return this.datasource.findById(id);
  }

  public findOne(filters: FilterCriteria<Book>): Promise<BookEntity | null> {
    return this.datasource.findOne(filters);
  }

  public findEntities(filters?: FilterCriteria<Book>): Promise<BookEntity[]> {
    return this.datasource.findEntities(filters);
  }

  public findMany<K extends keyof Book = keyof Book>(
    options?: QueryOptions<Book, K>
  ): Promise<PaginatedResult<Pick<Book, K>>> {
    return this.datasource.findMany(options);
  }

  public update(book: BookEntity): Promise<BookEntity> {
    return this.datasource.update(book);
  }

  public deleteById(id: string): Promise<boolean> {
    return this.datasource.deleteById(id);
  }
}
