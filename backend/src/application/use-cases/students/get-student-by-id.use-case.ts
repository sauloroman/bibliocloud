import type { StudentEntity } from '../../../domain/entities/student.entity';
import { NotFoundError } from '../../../domain/errors/domain.error';
import { StudentRepository } from '../../../domain/repositories/student.repository';

export class GetStudentByIdUseCase {
  constructor(private readonly studentRepository: StudentRepository) {}

  public async execute(id: string): Promise<StudentEntity> {
    const student = await this.studentRepository.findById(id);

    if (!student) {
      throw new NotFoundError(`Student with id "${id}" not found.`);
    }

    return student;
  }
}
