import { AuthorEntity } from '../entities/author.entity';
import type { Author } from '../interfaces/author.interface';
import { BaseDatasource } from './base.datasource';

export abstract class AuthorDatasource extends BaseDatasource<AuthorEntity, Author> { }
