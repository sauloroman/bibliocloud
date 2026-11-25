import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { BookDatasource } from '../../domain/datasources/book.datasource';
import { BookEntity } from '../../domain/entities/book.entity';
import { NotFoundError } from '../../domain/errors/domain.error';
import type { Book } from '../../domain/interfaces/book.interface';
import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../../domain/interfaces/query.interface';
import { MongoQueryMapper } from '../database/mongodb/mappers/mongo-query.mapper';
import { BookModel } from '../database/mongodb/models/book.model';
import { BookMapper } from '../mappers/book.mapper';

export class MongoBookDatasource extends BookDatasource {
  public async create(book: BookEntity): Promise<BookEntity> {
    const data = BookMapper.toPersistence(book);
    const created = await BookModel.create(data);
    return BookMapper.toEntity(created);
  }

  public async findById(id: string): Promise<BookEntity | null> {
    if (!RegexAdapter.isMongoId(id)) return null;

    const doc = await BookModel.findById(id);
    return doc ? BookMapper.toEntity(doc) : null;
  }

  public async findOne(filters: FilterCriteria<Book>): Promise<BookEntity | null> {
    const mongoFilter = MongoQueryMapper.toFilter(filters);
    const doc = await BookModel.findOne(mongoFilter);
    return doc ? BookMapper.toEntity(doc) : null;
  }

  public async findEntities(filters?: FilterCriteria<Book>): Promise<BookEntity[]> {
    const mongoFilter = MongoQueryMapper.toFilter(filters);
    const docs = await BookModel.find(mongoFilter);
    return docs.map((doc) => BookMapper.toEntity(doc));
  }

  public async findMany<K extends keyof Book = keyof Book>(
    options?: QueryOptions<Book, K>
  ): Promise<PaginatedResult<Pick<Book, K>>> {
    const mongoFilter = MongoQueryMapper.toFilter(options?.filters);
    const projection = MongoQueryMapper.toProjection(options?.columns);
    const sort = MongoQueryMapper.toSort(options?.sort);
    const { page, limit, skip } = MongoQueryMapper.toPagination(options?.pagination);

    const query = BookModel.find(mongoFilter);
    if (projection) query.select(projection);
    if (sort) query.sort(sort);
    query.skip(skip).limit(limit);

    const [docs, total] = await Promise.all([
      query.lean<Record<string, unknown>[]>(),
      BookModel.countDocuments(mongoFilter),
    ]);

    const data = docs.map((doc) => MongoQueryMapper.mapLeanDocument<Book, K>(doc));
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return { data, total, page, limit, totalPages };
  }

  public async update(book: BookEntity): Promise<BookEntity> {
    if (!RegexAdapter.isMongoId(book.id)) {
      throw new NotFoundError(`Book with id "${book.id}" not found.`);
    }

    const data = BookMapper.toPersistence(book);
    const updated = await BookModel.findByIdAndUpdate(book.id, data, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updated) {
      throw new NotFoundError(`Book with id "${book.id}" not found.`);
    }

    return BookMapper.toEntity(updated);
  }

  public async deleteById(id: string): Promise<boolean> {
    if (!RegexAdapter.isMongoId(id)) return false;

    const deleted = await BookModel.findByIdAndDelete(id);
    return deleted !== null;
  }
}
