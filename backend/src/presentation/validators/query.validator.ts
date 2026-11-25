import { RegexAdapter } from '../../config/plugin/regex.adapter';
import { ValidationError } from '../../domain/errors/domain.error';
import type {
  FilterCriteria,
  PaginationOption,
  QueryOptions,
  SortOption,
} from '../../domain/interfaces/query.interface';

const ALLOWED_OPERATORS = new Set([
  'eq',
  'ne',
  'gt',
  'gte',
  'lt',
  'lte',
  'in',
  'nin',
  'contains',
]);

export class QueryValidator {
  public static validateId(id: unknown): string {
    if (typeof id !== 'string' || !RegexAdapter.isMongoId(id)) {
      throw new ValidationError('Invalid id format.');
    }

    return id;
  }

  public static validateQueryParams<T>(
    query: Record<string, unknown>,
    allowedFields: readonly (keyof T)[]
  ): QueryOptions<T> {
    const allowedSet = new Set(allowedFields.map(String));
    const { filters, columns, sort, page, limit } = query;

    let parsedFilters: unknown;
    if (typeof filters === 'string' && filters.trim() !== '') {
      try {
        parsedFilters = JSON.parse(filters);
      } catch {
        throw new ValidationError('filters query param is not valid JSON.');
      }
    } else if (filters !== undefined && typeof filters !== 'string') {
      throw new ValidationError('filters query param must be a JSON string.');
    }

    let parsedColumns: unknown;
    if (typeof columns === 'string') {
      const list = columns
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
      parsedColumns = list.length > 0 ? list : undefined;
    } else if (Array.isArray(columns)) {
      parsedColumns = columns;
    } else if (columns !== undefined) {
      throw new ValidationError('columns query param must be a comma-separated string.');
    }

    let parsedSort: unknown;
    if (typeof sort === 'string') {
      const list = sort
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
        .map((entry) => {
          const [field, direction = 'asc'] = entry.split(':');
          return { field: field?.trim(), direction: direction.trim() };
        });
      parsedSort = list.length > 0 ? list : undefined;
    } else if (sort !== undefined) {
      throw new ValidationError('sort query param must be a string (e.g. "fullName:asc").');
    }

    const hasPagination =
      (typeof page === 'string' && page.trim() !== '') ||
      (typeof limit === 'string' && limit.trim() !== '');

    const parsedPagination = hasPagination
      ? {
          page: typeof page === 'string' && page.trim() !== '' ? Number(page) : undefined,
          limit: typeof limit === 'string' && limit.trim() !== '' ? Number(limit) : undefined,
        }
      : undefined;

    return {
      filters: this.validateFilters<T>(parsedFilters, allowedSet),
      columns: this.validateColumns<T>(parsedColumns, allowedSet),
      sort: this.validateSort<T>(parsedSort, allowedSet),
      pagination: this.validatePagination(parsedPagination),
    };
  }

  private static validateFilters<T>(
    filters: unknown,
    allowedSet: Set<string>
  ): FilterCriteria<T> | undefined {
    if (filters === undefined) return undefined;

    if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
      throw new ValidationError('filters must be an object.');
    }

    for (const [field, value] of Object.entries(filters)) {
      if (!allowedSet.has(field)) {
        throw new ValidationError(`Field "${field}" is not allowed in filters.`);
      }

      if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        for (const op of Object.keys(value)) {
          if (!ALLOWED_OPERATORS.has(op)) {
            throw new ValidationError(`Operator "${op}" is not allowed in filters.`);
          }
        }
      }
    }

    return filters as FilterCriteria<T>;
  }

  private static validateColumns<T>(
    columns: unknown,
    allowedSet: Set<string>
  ): (keyof T)[] | undefined {
    if (columns === undefined) return undefined;

    if (!Array.isArray(columns)) {
      throw new ValidationError('columns must be an array of field names.');
    }

    for (const col of columns) {
      if (typeof col !== 'string' || !allowedSet.has(col)) {
        throw new ValidationError(`Column "${String(col)}" is not allowed.`);
      }
    }

    return columns as (keyof T)[];
  }

  private static validateSort<T>(
    sort: unknown,
    allowedSet: Set<string>
  ): SortOption<T>[] | undefined {
    if (sort === undefined) return undefined;

    if (!Array.isArray(sort)) {
      throw new ValidationError('sort must be an array.');
    }

    for (const item of sort) {
      if (!item || typeof item !== 'object') {
        throw new ValidationError('Each sort item must be an object.');
      }

      const { field, direction } = item as Record<string, unknown>;
      if (typeof field !== 'string' || !allowedSet.has(field)) {
        throw new ValidationError(`Sort field "${String(field)}" is not allowed.`);
      }

      if (direction !== 'asc' && direction !== 'desc') {
        throw new ValidationError('Sort direction must be "asc" or "desc".');
      }
    }

    return sort as SortOption<T>[];
  }

  private static validatePagination(pagination: unknown): PaginationOption | undefined {
    if (pagination === undefined) return undefined;

    if (!pagination || typeof pagination !== 'object' || Array.isArray(pagination)) {
      throw new ValidationError('pagination must be an object.');
    }

    const { page, limit } = pagination as Record<string, unknown>;

    if (page !== undefined && (typeof page !== 'number' || !Number.isInteger(page) || page < 1)) {
      throw new ValidationError('pagination.page must be an integer >= 1.');
    }

    if (
      limit !== undefined &&
      (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 100)
    ) {
      throw new ValidationError('pagination.limit must be an integer between 1 and 100.');
    }

    return {
      page: page as number | undefined,
      limit: limit as number | undefined,
    };
  }
}
