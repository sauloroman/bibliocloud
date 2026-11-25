import type { CreateAuthorDto, UpdateAuthorDto } from '../../application/dtos/author.dto';
import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { ValidationError } from '../../domain/errors/domain.error';
import type { Author } from '../../domain/interfaces/author.interface';
import { QueryValidator } from './query.validator';

export const ALLOWED_AUTHOR_FIELDS: readonly (keyof Author)[] = [
  'id',
  'fullName',
  'nationality',
  'birthDate',
  'biography',
  'createdAt',
];

export class AuthorValidator {
  public static validateCreate(body: unknown): CreateAuthorDto {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { fullName, nationality, birthDate, biography } = body as Record<string, unknown>;

    if (typeof fullName !== 'string') {
      throw new ValidationError('fullName must be a valid string.');
    }

    if (typeof nationality !== 'string') {
      throw new ValidationError('nationality must be a valid string.');
    }

    const cleanFullName = RegexAdapter.normalizeSpaces(fullName);
    const cleanNationality = RegexAdapter.normalizeSpaces(nationality);

    if (!cleanFullName) {
      throw new ValidationError('fullName is required.');
    }

    if (!cleanNationality) {
      throw new ValidationError('nationality is required.');
    }

    return {
      fullName: cleanFullName,
      nationality: cleanNationality,
      birthDate: this.parseOptionalDate(birthDate),
      biography: this.parseOptionalBiography(biography),
    };
  }

  public static validateUpdate(id: unknown, body: unknown): UpdateAuthorDto {
    const validId = QueryValidator.validateId(id);

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { fullName, nationality, birthDate, biography } = body as Record<string, unknown>;

    if (
      fullName === undefined &&
      nationality === undefined &&
      birthDate === undefined &&
      biography === undefined
    ) {
      throw new ValidationError('At least one field must be provided to update.');
    }

    let cleanFullName: string | undefined;
    if (fullName !== undefined) {
      if (typeof fullName !== 'string') {
        throw new ValidationError('fullName must be a valid string.');
      }
      cleanFullName = RegexAdapter.normalizeSpaces(fullName);
      if (!cleanFullName) {
        throw new ValidationError('fullName cannot be empty.');
      }
    }

    let cleanNationality: string | undefined;
    if (nationality !== undefined) {
      if (typeof nationality !== 'string') {
        throw new ValidationError('nationality must be a valid string.');
      }
      cleanNationality = RegexAdapter.normalizeSpaces(nationality);
      if (!cleanNationality) {
        throw new ValidationError('nationality cannot be empty.');
      }
    }

    const parsedBirthDate =
      birthDate === null ? null : this.parseOptionalDate(birthDate);

    const parsedBiography =
      biography === null ? null : this.parseOptionalBiography(biography);

    return {
      id: validId,
      fullName: cleanFullName,
      nationality: cleanNationality,
      birthDate: parsedBirthDate,
      biography: parsedBiography,
    };
  }

  private static parseOptionalDate(value: unknown): Date | undefined {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }

    if (typeof value !== 'string' && !(value instanceof Date)) {
      throw new ValidationError('birthDate must be a valid date string.');
    }

    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) {
      throw new ValidationError('birthDate is not a valid date.');
    }

    return date;
  }

  private static parseOptionalBiography(value: unknown): string | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }

    if (typeof value !== 'string') {
      throw new ValidationError('biography must be a valid string.');
    }

    const trimmed = value.trim();
    return trimmed || undefined;
  }
}
