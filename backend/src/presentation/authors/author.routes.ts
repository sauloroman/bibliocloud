import { Router } from 'express';
import { AuthorService } from '../../application/services/author.service';
import { CreateAuthorUseCase } from '../../application/use-cases/authors/create-author.use-case';
import { DeleteAuthorUseCase } from '../../application/use-cases/authors/delete-author.use-case';
import { GetAuthorByIdUseCase } from '../../application/use-cases/authors/get-author-by-id.use-case';
import { SearchAuthorsUseCase } from '../../application/use-cases/authors/search-authors.use-case';
import { UpdateAuthorUseCase } from '../../application/use-cases/authors/update-author.use-case';
import { MongoAuthorDatasource } from '../../infrastructure/datasources/mongo-author.datasource';
import { MongoBookDatasource } from '../../infrastructure/datasources/mongo-book.datasource';
import { AuthorRepositoryImpl } from '../../infrastructure/repositories/author.repository.impl';
import { BookRepositoryImpl } from '../../infrastructure/repositories/book.repository.impl';
import { AuthorController } from './author.controller';

export class AuthorRoutes {
  public static get routes(): Router {
    const router = Router();

    const authorRepository = new AuthorRepositoryImpl(new MongoAuthorDatasource());
    const bookRepository = new BookRepositoryImpl(new MongoBookDatasource());

    const authorService = new AuthorService({
      createAuthor: new CreateAuthorUseCase(authorRepository),
      searchAuthors: new SearchAuthorsUseCase(authorRepository),
      getAuthorById: new GetAuthorByIdUseCase(authorRepository),
      updateAuthor: new UpdateAuthorUseCase(authorRepository),
      deleteAuthor: new DeleteAuthorUseCase(authorRepository, bookRepository),
    });

    const controller = new AuthorController(authorService);

    router.get('/', controller.searchAuthors);
    router.get('/:id', controller.getAuthorById);
    router.post('/', controller.createAuthor);
    router.patch('/:id', controller.updateAuthor);
    router.delete('/:id', controller.deleteAuthor);

    return router;
  }
}
