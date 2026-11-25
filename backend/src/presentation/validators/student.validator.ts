import type { CreateStudentDto, UpdateStudentDto } from '../../application/dtos/student.dto';
import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { ValidationError } from '../../domain/errors/domain.error';
import type { Student, StudentStatus } from '../../domain/interfaces/student.interface';
import { QueryValidator } from './query.validator';

export const ALLOWED_STUDENT_FIELDS: readonly (keyof Student)[] = [
  'id',
  'enrollmentCode',
  'fullName',
  'email',
  'phone',
  'program',
  'term',
  'status',
  'registeredAt',
];

export class StudentValidator {
  public static validateCreate(body: unknown): CreateStudentDto {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { enrollmentCode, fullName, email, phone, program, term, status } =
      body as Record<string, unknown>;

    const cleanCode = this.requireText(enrollmentCode, 'enrollmentCode');
    if (!RegexAdapter.isEnrollmentCode(cleanCode)) {
      throw new ValidationError('enrollmentCode format is invalid.');
    }

    const cleanFullName = this.requireText(fullName, 'fullName');

    const cleanEmail = this.requireText(email, 'email').toLowerCase();
    if (!RegexAdapter.isEmail(cleanEmail)) {
      throw new ValidationError('email format is invalid.');
    }

    const cleanProgram = this.requireText(program, 'program');
    const cleanTerm = this.requireText(term, 'term');
    const cleanPhone = this.parseOptionalPhone(phone);
    const parsedStatus = this.parseOptionalStatus(status);

    return {
      enrollmentCode: cleanCode,
      fullName: cleanFullName,
      email: cleanEmail,
      phone: cleanPhone,
      program: cleanProgram,
      term: cleanTerm,
      status: parsedStatus,
    };
  }

  public static validateUpdate(id: unknown, body: unknown): UpdateStudentDto {
    const validId = QueryValidator.validateId(id);

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { enrollmentCode, fullName, email, phone, program, term, status } =
      body as Record<string, unknown>;

    if (
      enrollmentCode === undefined &&
      fullName === undefined &&
      email === undefined &&
      phone === undefined &&
      program === undefined &&
      term === undefined &&
      status === undefined
    ) {
      throw new ValidationError('At least one field must be provided to update.');
    }

    let cleanCode: string | undefined;
    if (enrollmentCode !== undefined) {
      cleanCode = this.requireText(enrollmentCode, 'enrollmentCode');
      if (!RegexAdapter.isEnrollmentCode(cleanCode)) {
        throw new ValidationError('enrollmentCode format is invalid.');
      }
    }

    const cleanFullName =
      fullName !== undefined ? this.requireText(fullName, 'fullName') : undefined;

    let cleanEmail: string | undefined;
    if (email !== undefined) {
      cleanEmail = this.requireText(email, 'email').toLowerCase();
      if (!RegexAdapter.isEmail(cleanEmail)) {
        throw new ValidationError('email format is invalid.');
      }
    }

    const cleanPhone = phone === null ? null : this.parseOptionalPhone(phone);
    const cleanProgram =
      program !== undefined ? this.requireText(program, 'program') : undefined;
    const cleanTerm = term !== undefined ? this.requireText(term, 'term') : undefined;
    const parsedStatus = this.parseOptionalStatus(status);

    return {
      id: validId,
      enrollmentCode: cleanCode,
      fullName: cleanFullName,
      email: cleanEmail,
      phone: cleanPhone,
      program: cleanProgram,
      term: cleanTerm,
      status: parsedStatus,
    };
  }

  private static requireText(value: unknown, fieldName: string): string {
    if (typeof value !== 'string') {
      throw new ValidationError(`${fieldName} must be a valid string.`);
    }

    const clean = RegexAdapter.normalizeSpaces(value);
    if (!clean) {
      throw new ValidationError(`${fieldName} is required.`);
    }

    return clean;
  }

  private static parseOptionalPhone(value: unknown): string | undefined {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }

    if (typeof value !== 'string') {
      throw new ValidationError('phone must be a valid string.');
    }

    const clean = RegexAdapter.normalizeSpaces(value);
    if (!RegexAdapter.isPhone(clean)) {
      throw new ValidationError('phone format is invalid.');
    }

    return clean;
  }

  private static parseOptionalStatus(value: unknown): StudentStatus | undefined {
    if (value === undefined) return undefined;

    if (value !== 'active' && value !== 'suspended') {
      throw new ValidationError('status must be "active" or "suspended".');
    }

    return value;
  }
}
