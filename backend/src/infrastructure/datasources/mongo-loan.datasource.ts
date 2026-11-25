import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { LoanDatasource } from '../../domain/datasources/loan.datasource';
import { LoanEntity } from '../../domain/entities/loan.entity';
import { NotFoundError } from '../../domain/errors/domain.error';
import type { Loan } from '../../domain/interfaces/loan.interface';
import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../../domain/interfaces/query.interface';
import { MongoQueryMapper } from '../database/mongodb/mappers/mongo-query.mapper';
import { LoanModel } from '../database/mongodb/models/loan.model';
import { LoanMapper } from '../mappers/loan.mapper';

export class MongoLoanDatasource extends LoanDatasource {
  public async create(loan: LoanEntity): Promise<LoanEntity> {
    const data = LoanMapper.toPersistence(loan);
    const created = await LoanModel.create(data);
    return LoanMapper.toEntity(created);
  }

  public async findById(id: string): Promise<LoanEntity | null> {
    if (!RegexAdapter.isMongoId(id)) return null;

    const doc = await LoanModel.findById(id);
    return doc ? LoanMapper.toEntity(doc) : null;
  }

  public async findOne(filters: FilterCriteria<Loan>): Promise<LoanEntity | null> {
    const mongoFilter = MongoQueryMapper.toFilter(filters);
    const doc = await LoanModel.findOne(mongoFilter);
    return doc ? LoanMapper.toEntity(doc) : null;
  }

  public async findEntities(filters?: FilterCriteria<Loan>): Promise<LoanEntity[]> {
    const mongoFilter = MongoQueryMapper.toFilter(filters);
    const docs = await LoanModel.find(mongoFilter);
    return docs.map((doc) => LoanMapper.toEntity(doc));
  }

  public async findMany<K extends keyof Loan = keyof Loan>(
    options?: QueryOptions<Loan, K>
  ): Promise<PaginatedResult<Pick<Loan, K>>> {
    const mongoFilter = MongoQueryMapper.toFilter(options?.filters);
    const projection = MongoQueryMapper.toProjection(options?.columns);
    const sort = MongoQueryMapper.toSort(options?.sort);
    const { page, limit, skip } = MongoQueryMapper.toPagination(options?.pagination);

    const query = LoanModel.find(mongoFilter);
    if (projection) query.select(projection);
    if (sort) query.sort(sort);
    query.skip(skip).limit(limit);

    const [docs, total] = await Promise.all([
      query.lean<Record<string, unknown>[]>(),
      LoanModel.countDocuments(mongoFilter),
    ]);

    const data = docs.map((doc) => MongoQueryMapper.mapLeanDocument<Loan, K>(doc));
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return { data, total, page, limit, totalPages };
  }

  public async update(loan: LoanEntity): Promise<LoanEntity> {
    if (!RegexAdapter.isMongoId(loan.id)) {
      throw new NotFoundError(`Loan with id "${loan.id}" not found.`);
    }

    const data = LoanMapper.toPersistence(loan);
    const updated = await LoanModel.findByIdAndUpdate(loan.id, data, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updated) {
      throw new NotFoundError(`Loan with id "${loan.id}" not found.`);
    }

    return LoanMapper.toEntity(updated);
  }

  public async deleteById(id: string): Promise<boolean> {
    if (!RegexAdapter.isMongoId(id)) return false;

    const deleted = await LoanModel.findByIdAndDelete(id);
    return deleted !== null;
  }
}
