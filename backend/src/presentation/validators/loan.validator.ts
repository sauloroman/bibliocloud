import type {
  CreateLoanDto,
  ReturnLoanItemInput,
  ReturnLoanItemsDto,
  UpdateLoanDto,
} from '../../application/dtos/loan.dto';
import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { ValidationError } from '../../domain/errors/domain.error';
import type { Loan, LoanStatus, ReturnCondition } from '../../domain/interfaces/loan.interface';
import { QueryValidator } from './query.validator';

export const ALLOWED_LOAN_FIELDS: readonly (keyof Loan)[] = [
  'id',
  'studentId',
  'loanDate',
  'dueDate',
  'status',
  'items',
  'notes',
];

export class LoanValidator {
  public static validateCreate(body: unknown): CreateLoanDto {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { studentId, bookIds, loanDate, dueDate, notes } = body as Record<string, unknown>;

    const cleanStudentId = this.requireMongoId(studentId, 'studentId');
    const cleanBookIds = this.requireMongoIdArray(bookIds, 'bookIds');
    const parsedLoanDate =
      loanDate !== undefined && loanDate !== null && loanDate !== ''
        ? this.requireDate(loanDate, 'loanDate')
        : undefined;
    const parsedDueDate = this.requireDate(dueDate, 'dueDate');
    const cleanNotes = this.parseOptionalNotes(notes);

    return {
      studentId: cleanStudentId,
      bookIds: cleanBookIds,
      loanDate: parsedLoanDate,
      dueDate: parsedDueDate,
      notes: cleanNotes,
    };
  }

  public static validateReturn(id: unknown, body: unknown): ReturnLoanItemsDto {
    const loanId = QueryValidator.validateId(id);

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { items, returnDate, notes } = body as Record<string, unknown>;

    if (!Array.isArray(items) || items.length === 0) {
      throw new ValidationError('items must be a non-empty array.');
    }

    const parsedItems: ReturnLoanItemInput[] = items.map((entry) => {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        throw new ValidationError('Each item must be an object with bookId and condition.');
      }

      const { bookId, condition } = entry as Record<string, unknown>;
      const cleanBookId = this.requireMongoId(bookId, 'items[].bookId');
      const validCondition = this.requireReturnCondition(condition);

      return { bookId: cleanBookId, condition: validCondition };
    });

    const parsedReturnDate =
      returnDate !== undefined && returnDate !== null && returnDate !== ''
        ? this.requireDate(returnDate, 'returnDate')
        : undefined;

    const parsedNotes = notes === null ? null : this.parseOptionalNotes(notes);

    return {
      loanId,
      items: parsedItems,
      returnDate: parsedReturnDate,
      notes: parsedNotes,
    };
  }

  public static validateUpdate(id: unknown, body: unknown): UpdateLoanDto {
    const validId = QueryValidator.validateId(id);

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ValidationError('Request body must be a JSON object.');
    }

    const { dueDate, status, notes } = body as Record<string, unknown>;

    if (dueDate === undefined && status === undefined && notes === undefined) {
      throw new ValidationError('At least one field must be provided to update.');
    }

    const parsedDueDate =
      dueDate !== undefined ? this.requireDate(dueDate, 'dueDate') : undefined;

    let parsedStatus: Exclude<LoanStatus, 'returned'> | undefined;
    if (status !== undefined) {
      if (status !== 'active' && status !== 'partial' && status !== 'overdue') {
        throw new ValidationError('status must be "active", "partial" or "overdue".');
      }
      parsedStatus = status;
    }

    const parsedNotes = notes === null ? null : this.parseOptionalNotes(notes);

    return {
      id: validId,
      dueDate: parsedDueDate,
      status: parsedStatus,
      notes: parsedNotes,
    };
  }

  private static requireMongoId(value: unknown, fieldName: string): string {
    if (typeof value !== 'string' || !RegexAdapter.isMongoId(value.trim())) {
      throw new ValidationError(`${fieldName} must be a valid id.`);
    }
    return value.trim();
  }

  private static requireMongoIdArray(value: unknown, fieldName: string): string[] {
    if (!Array.isArray(value) || value.length === 0) {
      throw new ValidationError(`${fieldName} must be a non-empty array.`);
    }

    const cleanIds: string[] = [];
    for (const id of value) {
      cleanIds.push(this.requireMongoId(id, `${fieldName}[]`));
    }

    return [...new Set(cleanIds)];
  }

  private static requireDate(value: unknown, fieldName: string): Date {
    if (typeof value !== 'string' && !(value instanceof Date)) {
      throw new ValidationError(`${fieldName} must be a valid date string.`);
    }

    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) {
      throw new ValidationError(`${fieldName} is not a valid date.`);
    }

    return date;
  }

  private static requireReturnCondition(value: unknown): ReturnCondition {
    if (value !== 'good' && value !== 'damaged') {
      throw new ValidationError('condition must be "good" or "damaged".');
    }
    return value;
  }

  private static parseOptionalNotes(value: unknown): string | undefined {
    if (value === undefined || value === null) return undefined;

    if (typeof value !== 'string') {
      throw new ValidationError('notes must be a valid string.');
    }

    const trimmed = value.trim();
    return trimmed || undefined;
  }
}
