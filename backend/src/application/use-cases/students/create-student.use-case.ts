import { StudentEntity } from '../../../domain/entities/student.entity';
import { BusinessRuleError, ConflictError } from '../../../domain/errors/domain.error';
import { StudentRepository } from '../../../domain/repositories/student.repository';
import type { CreateStudentDto } from '../../dtos/student.dto';

export class CreateStudentUseCase {
  constructor(private readonly studentRepository: StudentRepository) {}

  public async execute(dto: CreateStudentDto): Promise<StudentEntity> {
    if (dto.fullName.length < 2) {
      throw new BusinessRuleError('Student fullName must have at least 2 characters.');
    }

    const [existingByCode, existingByEmail] = await Promise.all([
      this.studentRepository.findOne({ enrollmentCode: dto.enrollmentCode }),
      this.studentRepository.findOne({ email: dto.email.toLowerCase() }),
    ]);

    if (existingByCode) {
      throw new ConflictError(
        `Student with enrollmentCode "${dto.enrollmentCode}" already exists.`
      );
    }

    if (existingByEmail) {
      throw new ConflictError(`Student with email "${dto.email}" already exists.`);
    }

    const student = StudentEntity.create({
      enrollmentCode: dto.enrollmentCode,
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
      program: dto.program,
      term: dto.term,
      status: dto.status,
    });

    return this.studentRepository.create(student);
  }
}
