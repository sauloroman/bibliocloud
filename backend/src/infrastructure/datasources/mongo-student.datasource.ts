import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { StudentDatasource } from '../../domain/datasources/student.datasource';
import { StudentEntity } from '../../domain/entities/student.entity';
import { NotFoundError } from '../../domain/errors/domain.error';
import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../../domain/interfaces/query.interface';
import type { Student } from '../../domain/interfaces/student.interface';
import { MongoQueryMapper } from '../database/mongodb/mappers/mongo-query.mapper';
import { StudentModel } from '../database/mongodb/models/student.model';
import { StudentMapper } from '../mappers/student.mapper';

export class MongoStudentDatasource extends StudentDatasource {
  public async create(student: StudentEntity): Promise<StudentEntity> {
    const data = StudentMapper.toPersistence(student);
    const created = await StudentModel.create(data);
    return StudentMapper.toEntity(created);
  }

  public async findById(id: string): Promise<StudentEntity | null> {
    if (!RegexAdapter.isMongoId(id)) return null;

    const doc = await StudentModel.findById(id);
    return doc ? StudentMapper.toEntity(doc) : null;
  }

  public async findOne(filters: FilterCriteria<Student>): Promise<StudentEntity | null> {
    const mongoFilter = MongoQueryMapper.toFilter(filters);
    const doc = await StudentModel.findOne(mongoFilter);
    return doc ? StudentMapper.toEntity(doc) : null;
  }

  public async findEntities(filters?: FilterCriteria<Student>): Promise<StudentEntity[]> {
    const mongoFilter = MongoQueryMapper.toFilter(filters);
    const docs = await StudentModel.find(mongoFilter);
    return docs.map((doc) => StudentMapper.toEntity(doc));
  }

  public async findMany<K extends keyof Student = keyof Student>(
    options?: QueryOptions<Student, K>
  ): Promise<PaginatedResult<Pick<Student, K>>> {
    const mongoFilter = MongoQueryMapper.toFilter(options?.filters);
    const projection = MongoQueryMapper.toProjection(options?.columns);
    const sort = MongoQueryMapper.toSort(options?.sort);
    const { page, limit, skip } = MongoQueryMapper.toPagination(options?.pagination);

    const query = StudentModel.find(mongoFilter);
    if (projection) query.select(projection);
    if (sort) query.sort(sort);
    query.skip(skip).limit(limit);

    const [docs, total] = await Promise.all([
      query.lean<Record<string, unknown>[]>(),
      StudentModel.countDocuments(mongoFilter),
    ]);

    const data = docs.map((doc) => MongoQueryMapper.mapLeanDocument<Student, K>(doc));
    const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

    return { data, total, page, limit, totalPages };
  }

  public async update(student: StudentEntity): Promise<StudentEntity> {
    if (!RegexAdapter.isMongoId(student.id)) {
      throw new NotFoundError(`Student with id "${student.id}" not found.`);
    }

    const data = StudentMapper.toPersistence(student);
    const updated = await StudentModel.findByIdAndUpdate(student.id, data, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updated) {
      throw new NotFoundError(`Student with id "${student.id}" not found.`);
    }

    return StudentMapper.toEntity(updated);
  }

  public async deleteById(id: string): Promise<boolean> {
    if (!RegexAdapter.isMongoId(id)) return false;

    const deleted = await StudentModel.findByIdAndDelete(id);
    return deleted !== null;
  }
}
