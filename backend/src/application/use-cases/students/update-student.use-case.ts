import { StudentEntity } from '../../../domain/entities/student.entity';
import {
  BusinessRuleError,
  ConflictError,
  NotFoundError,
} from '../../../domain/errors/domain.error';
import { StudentRepository } from '../../../domain/repositories/student.repository';
import type { UpdateStudentDto } from '../../dtos/student.dto';

export class UpdateStudentUseCase {
  constructor(private readonly studentRepository: StudentRepository) {}

  public async execute(dto: UpdateStudentDto): Promise<StudentEntity> {
    const existing = await this.studentRepository.findById(dto.id);
    if (!existing) {
      throw new NotFoundError(`Student with id "${dto.id}" not found.`);
    }

    const nextEnrollmentCode = dto.enrollmentCode ?? existing.enrollmentCode;
    const nextFullName = dto.fullName ?? existing.fullName;
    const nextEmail = (dto.email ?? existing.email).toLowerCase();
    const nextPhone = dto.phone === null ? undefined : (dto.phone ?? existing.phone);
    const nextProgram = dto.program ?? existing.program;
    const nextTerm = dto.term ?? existing.term;
    const nextStatus = dto.status ?? existing.status;

    if (nextFullName.length < 2) {
      throw new BusinessRuleError('Student fullName must have at least 2 characters.');
    }

    if (nextEnrollmentCode !== existing.enrollmentCode) {
      const codeOwner = await this.studentRepository.findOne({
        enrollmentCode: nextEnrollmentCode,
      });
      if (codeOwner && codeOwner.id !== existing.id) {
        throw new ConflictError(
          `Student with enrollmentCode "${nextEnrollmentCode}" already exists.`
        );
      }
    }

    if (nextEmail !== existing.email.toLowerCase()) {
      const emailOwner = await this.studentRepository.findOne({ email: nextEmail });
      if (emailOwner && emailOwner.id !== existing.id) {
        throw new ConflictError(`Student with email "${nextEmail}" already exists.`);
      }
    }

    const updatedStudent = StudentEntity.create({
      id: existing.id,
      enrollmentCode: nextEnrollmentCode,
      fullName: nextFullName,
      email: nextEmail,
      phone: nextPhone,
      program: nextProgram,
      term: nextTerm,
      status: nextStatus,
      registeredAt: existing.registeredAt,
    });

    return this.studentRepository.update(updatedStudent);
  }
}
