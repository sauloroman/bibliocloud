import { Router } from 'express';
import { BookService } from '../../application/services/book.service';
import { CreateBookUseCase } from '../../application/use-cases/books/create-book.use-case';
import { DeleteBookUseCase } from '../../application/use-cases/books/delete-book.use-case';
import { GetBookByIdUseCase } from '../../application/use-cases/books/get-book-by-id.use-case';
import { SearchBooksUseCase } from '../../application/use-cases/books/search-books.use-case';
import { UpdateBookUseCase } from '../../application/use-cases/books/update-book.use-case';
import { MongoAuthorDatasource } from '../../infrastructure/datasources/mongo-author.datasource';
import { MongoBookDatasource } from '../../infrastructure/datasources/mongo-book.datasource';
import { MongoLoanDatasource } from '../../infrastructure/datasources/mongo-loan.datasource';
import { AuthorRepositoryImpl } from '../../infrastructure/repositories/author.repository.impl';
import { BookRepositoryImpl } from '../../infrastructure/repositories/book.repository.impl';
import { LoanRepositoryImpl } from '../../infrastructure/repositories/loan.repository.impl';
import { BookController } from './book.controller';

export class BookRoutes {
  public static get routes(): Router {
    const router = Router();

    const bookRepository = new BookRepositoryImpl(new MongoBookDatasource());
    const authorRepository = new AuthorRepositoryImpl(new MongoAuthorDatasource());
    const loanRepository = new LoanRepositoryImpl(new MongoLoanDatasource());

    const bookService = new BookService({
      createBook: new CreateBookUseCase(bookRepository, authorRepository),
      searchBooks: new SearchBooksUseCase(bookRepository),
      getBookById: new GetBookByIdUseCase(bookRepository),
      updateBook: new UpdateBookUseCase(bookRepository, authorRepository),
      deleteBook: new DeleteBookUseCase(bookRepository, loanRepository),
    });

    const controller = new BookController(bookService);

    router.get('/', controller.searchBooks);
    router.get('/:id', controller.getBookById);
    router.post('/', controller.createBook);
    router.patch('/:id', controller.updateBook);
    router.delete('/:id', controller.deleteBook);

    return router;
  }
}
