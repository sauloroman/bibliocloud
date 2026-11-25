import type { BookEntity } from '../../domain/entities/book.entity';
import type { Book } from '../../domain/interfaces/book.interface';
import type { PaginatedResult, QueryOptions } from '../../domain/interfaces/query.interface';
import type { CreateBookDto, UpdateBookDto } from '../dtos/book.dto';
import type { CreateBookUseCase } from '../use-cases/books/create-book.use-case';
import type { DeleteBookUseCase } from '../use-cases/books/delete-book.use-case';
import type { GetBookByIdUseCase } from '../use-cases/books/get-book-by-id.use-case';
import type { SearchBooksUseCase } from '../use-cases/books/search-books.use-case';
import type { UpdateBookUseCase } from '../use-cases/books/update-book.use-case';

export interface BookServiceDependencies {
  createBook: CreateBookUseCase;
  searchBooks: SearchBooksUseCase;
  getBookById: GetBookByIdUseCase;
  updateBook: UpdateBookUseCase;
  deleteBook: DeleteBookUseCase;
}

export class BookService {
  private readonly createBookUseCase: CreateBookUseCase;
  private readonly searchBooksUseCase: SearchBooksUseCase;
  private readonly getBookByIdUseCase: GetBookByIdUseCase;
  private readonly updateBookUseCase: UpdateBookUseCase;
  private readonly deleteBookUseCase: DeleteBookUseCase;

  constructor(deps: BookServiceDependencies) {
    this.createBookUseCase = deps.createBook;
    this.searchBooksUseCase = deps.searchBooks;
    this.getBookByIdUseCase = deps.getBookById;
    this.updateBookUseCase = deps.updateBook;
    this.deleteBookUseCase = deps.deleteBook;
  }

  public create(dto: CreateBookDto): Promise<BookEntity> {
    return this.createBookUseCase.execute(dto);
  }

  public search<K extends keyof Book = keyof Book>(
    options?: QueryOptions<Book, K>
  ): Promise<PaginatedResult<Pick<Book, K>>> {
    return this.searchBooksUseCase.execute(options);
  }

  public getById(id: string): Promise<BookEntity> {
    return this.getBookByIdUseCase.execute(id);
  }

  public update(dto: UpdateBookDto): Promise<BookEntity> {
    return this.updateBookUseCase.execute(dto);
  }

  public deleteById(id: string): Promise<{ deleted: true; id: string }> {
    return this.deleteBookUseCase.execute(id);
  }
}
