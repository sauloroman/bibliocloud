import { StudentDatasource } from '../../domain/datasources/student.datasource';
import { StudentEntity } from '../../domain/entities/student.entity';
import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../../domain/interfaces/query.interface';
import type { Student } from '../../domain/interfaces/student.interface';
import { StudentRepository } from '../../domain/repositories/student.repository';

export class StudentRepositoryImpl extends StudentRepository {
  constructor(private readonly datasource: StudentDatasource) {
    super();
  }

  public create(student: StudentEntity): Promise<StudentEntity> {
    return this.datasource.create(student);
  }

  public findById(id: string): Promise<StudentEntity | null> {
    return this.datasource.findById(id);
  }

  public findOne(filters: FilterCriteria<Student>): Promise<StudentEntity | null> {
    return this.datasource.findOne(filters);
  }

  public findEntities(filters?: FilterCriteria<Student>): Promise<StudentEntity[]> {
    return this.datasource.findEntities(filters);
  }

  public findMany<K extends keyof Student = keyof Student>(
    options?: QueryOptions<Student, K>
  ): Promise<PaginatedResult<Pick<Student, K>>> {
    return this.datasource.findMany(options);
  }

  public update(student: StudentEntity): Promise<StudentEntity> {
    return this.datasource.update(student);
  }

  public deleteById(id: string): Promise<boolean> {
    return this.datasource.deleteById(id);
  }
}
