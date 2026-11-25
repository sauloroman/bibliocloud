import type { Request, Response } from 'express';
import type { AuthorService } from '../../application/services/author.service';
import type { Author } from '../../domain/interfaces/author.interface';
import { ALLOWED_AUTHOR_FIELDS, AuthorValidator } from '../validators/author.validator';
import { QueryValidator } from '../validators/query.validator';

export class AuthorController {
  constructor(private readonly authorService: AuthorService) {}

  public createAuthor = async (req: Request, res: Response): Promise<void> => {
    const dto = AuthorValidator.validateCreate(req.body);
    const author = await this.authorService.create(dto);

    res.status(201).json(author);
  };

  public searchAuthors = async (req: Request, res: Response): Promise<void> => {
    const options = QueryValidator.validateQueryParams<Author>(
      req.query as Record<string, unknown>,
      ALLOWED_AUTHOR_FIELDS
    );
    const result = await this.authorService.search(options);

    res.status(200).json(result);
  };

  public getAuthorById = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const author = await this.authorService.getById(id);

    res.status(200).json(author);
  };

  public updateAuthor = async (req: Request, res: Response): Promise<void> => {
    const dto = AuthorValidator.validateUpdate(req.params['id'], req.body);
    const author = await this.authorService.update(dto);

    res.status(200).json(author);
  };

  public deleteAuthor = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const result = await this.authorService.deleteById(id);

    res.status(200).json(result);
  };
}
