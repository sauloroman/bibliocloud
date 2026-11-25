import type {
  CreateBookDto,
  UpdateBookDto,
  UpdateBookLocationDto,
} from '../../application/dtos/book.dto';
import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { ValidationError } from '../../domain/errors/domain.error';
import type { Book, BookLocation } from '../../domain/interfaces/book.interface';
import { QueryValidator } from './query.validator';

export const ALLOWED_BOOK_FIELDS: readonly (keyof Book)[] = [
  'id',
  'title',
  'code',
  'authorIds',
  'categories',
  'publishedYear',
  'totalCopies',
  'availableCopies',
  'location',
  'createdAt',
];

export class BookValidator {
  public static validateCreate(body: unknown): CreateBookDto {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const {
      title,
      code,
      authorIds,
      categories,
      publishedYear,
      totalCopies,
      availableCopies,
      location,
    } = body as Record<string, unknown>;

    const cleanTitle = this.requireText(title, 'title');
    const cleanCode = this.requireIsbn13(code);
    const cleanAuthorIds = this.requireAuthorIds(authorIds);
    const cleanCategories = this.requireCategories(categories);
    const validYear = this.requireInteger(publishedYear, 'publishedYear', 1);
    const validTotalCopies = this.requireInteger(totalCopies, 'totalCopies', 1);
    const validAvailableCopies =
      availableCopies !== undefined
        ? this.requireInteger(availableCopies, 'availableCopies', 0)
        : undefined;
    const cleanLocation = this.requireLocation(location);

    return {
      title: cleanTitle,
      code: cleanCode,
      authorIds: cleanAuthorIds,
      categories: cleanCategories,
      publishedYear: validYear,
      totalCopies: validTotalCopies,
      availableCopies: validAvailableCopies,
      location: cleanLocation,
    };
  }

  public static validateUpdate(id: unknown, body: unknown): UpdateBookDto {
    const validId = QueryValidator.validateId(id);

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const {
      title,
      code,
      authorIds,
      categories,
      publishedYear,
      totalCopies,
      availableCopies,
      location,
    } = body as Record<string, unknown>;

    if (
      title === undefined &&
      code === undefined &&
      authorIds === undefined &&
      categories === undefined &&
      publishedYear === undefined &&
      totalCopies === undefined &&
      availableCopies === undefined &&
      location === undefined
    ) {
      throw new ValidationError('At least one field must be provided to update.');
    }

    const cleanTitle = title !== undefined ? this.requireText(title, 'title') : undefined;
    const cleanCode = code !== undefined ? this.requireIsbn13(code) : undefined;
    const cleanAuthorIds =
      authorIds !== undefined ? this.requireAuthorIds(authorIds) : undefined;
    const cleanCategories =
      categories !== undefined ? this.requireCategories(categories) : undefined;
    const validYear =
      publishedYear !== undefined
        ? this.requireInteger(publishedYear, 'publishedYear', 1)
        : undefined;
    const validTotalCopies =
      totalCopies !== undefined
        ? this.requireInteger(totalCopies, 'totalCopies', 1)
        : undefined;
    const validAvailableCopies =
      availableCopies !== undefined
        ? this.requireInteger(availableCopies, 'availableCopies', 0)
        : undefined;
    const cleanLocation =
      location !== undefined ? this.parsePartialLocation(location) : undefined;

    return {
      id: validId,
      title: cleanTitle,
      code: cleanCode,
      authorIds: cleanAuthorIds,
      categories: cleanCategories,
      publishedYear: validYear,
      totalCopies: validTotalCopies,
      availableCopies: validAvailableCopies,
      location: cleanLocation,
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

  private static requireIsbn13(value: unknown): string {
    const clean = this.requireText(value, 'code');
    if (!RegexAdapter.isIsbn13(clean)) {
      throw new ValidationError('code must be a valid ISBN-13.');
    }
    return clean;
  }

  private static requireAuthorIds(value: unknown): string[] {
    if (!Array.isArray(value) || value.length === 0) {
      throw new ValidationError('authorIds must be a non-empty array.');
    }

    const cleanIds: string[] = [];
    for (const id of value) {
      if (typeof id !== 'string' || !RegexAdapter.isMongoId(id.trim())) {
        throw new ValidationError(`Invalid authorId format: "${String(id)}".`);
      }
      cleanIds.push(id.trim());
    }

    return [...new Set(cleanIds)];
  }

  private static requireCategories(value: unknown): string[] {
    if (!Array.isArray(value) || value.length === 0) {
      throw new ValidationError('categories must be a non-empty array.');
    }

    const cleanCategories: string[] = [];
    for (const item of value) {
      if (typeof item !== 'string') {
        throw new ValidationError('Each category must be a valid string.');
      }
      const clean = RegexAdapter.normalizeSpaces(item);
      if (!clean) {
        throw new ValidationError('Category entries cannot be empty.');
      }
      cleanCategories.push(clean);
    }

    return [...new Set(cleanCategories)];
  }

  private static requireInteger(value: unknown, fieldName: string, min: number): number {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < min) {
      throw new ValidationError(`${fieldName} must be an integer >= ${min}.`);
    }
    return value;
  }

  private static requireLocation(value: unknown): BookLocation {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new ValidationError('location must be an object with aisle and shelf.');
    }

    const { aisle, shelf } = value as Record<string, unknown>;
    return {
      aisle: this.requireText(aisle, 'location.aisle'),
      shelf: this.requireText(shelf, 'location.shelf'),
    };
  }

  private static parsePartialLocation(value: unknown): UpdateBookLocationDto {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new ValidationError('location must be an object.');
    }

    const { aisle, shelf } = value as Record<string, unknown>;
    if (aisle === undefined && shelf === undefined) {
      throw new ValidationError('location must include aisle or shelf.');
    }

    return {
      aisle: aisle !== undefined ? this.requireText(aisle, 'location.aisle') : undefined,
      shelf: shelf !== undefined ? this.requireText(shelf, 'location.shelf') : undefined,
    };
  }
}
