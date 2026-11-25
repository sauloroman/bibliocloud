import type { Request, Response } from 'express';
import type { BookService } from '../../application/services/book.service';
import type { Book } from '../../domain/interfaces/book.interface';
import { ALLOWED_BOOK_FIELDS, BookValidator } from '../validators/book.validator';
import { QueryValidator } from '../validators/query.validator';

export class BookController {
  constructor(private readonly bookService: BookService) {}

  public createBook = async (req: Request, res: Response): Promise<void> => {
    const dto = BookValidator.validateCreate(req.body);
    const book = await this.bookService.create(dto);

    res.status(201).json(book);
  };

  public searchBooks = async (req: Request, res: Response): Promise<void> => {
    const options = QueryValidator.validateQueryParams<Book>(
      req.query as Record<string, unknown>,
      ALLOWED_BOOK_FIELDS
    );
    const result = await this.bookService.search(options);

    res.status(200).json(result);
  };

  public getBookById = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const book = await this.bookService.getById(id);

    res.status(200).json(book);
  };

  public updateBook = async (req: Request, res: Response): Promise<void> => {
    const dto = BookValidator.validateUpdate(req.params['id'], req.body);
    const book = await this.bookService.update(dto);

    res.status(200).json(book);
  };

  public deleteBook = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const result = await this.bookService.deleteById(id);

    res.status(200).json(result);
  };
}
