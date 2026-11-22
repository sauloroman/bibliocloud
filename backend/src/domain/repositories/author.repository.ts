import { AuthorEntity } from '../entities/author.entity';
import type { Author } from '../interfaces/author.interface';
import { BaseRepository } from './base.repository';

export abstract class AuthorRepository extends BaseRepository<AuthorEntity, Author> { }
