import type { PaginatedResult, QueryOptions } from '../../../domain/interfaces/query.interface';
import type { Student } from '../../../domain/interfaces/student.interface';
import { StudentRepository } from '../../../domain/repositories/student.repository';

export class SearchStudentsUseCase {
  constructor(private readonly studentRepository: StudentRepository) {}

  public execute<K extends keyof Student = keyof Student>(
    options?: QueryOptions<Student, K>
  ): Promise<PaginatedResult<Pick<Student, K>>> {
    return this.studentRepository.findMany(options);
  }
}
