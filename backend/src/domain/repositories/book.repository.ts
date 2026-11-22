import { BookEntity } from '../entities/book.entity';
import type { Book } from '../interfaces/book.interface';
import { BaseRepository } from './base.repository';

export abstract class BookRepository extends BaseRepository<BookEntity, Book> { }