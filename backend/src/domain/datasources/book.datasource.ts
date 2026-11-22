import { BookEntity } from '../entities/book.entity';
import type { Book } from '../interfaces/book.interface';
import { BaseDatasource } from './base.datasource';

export abstract class BookDatasource extends BaseDatasource<BookEntity, Book> { }
