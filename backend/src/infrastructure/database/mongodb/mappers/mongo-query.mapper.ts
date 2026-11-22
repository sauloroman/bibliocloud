import { RegexAdapter } from '../../../../config/plugin/regex.adapter';
import { ValidationError } from '../../../../domain/errors/domain.error';
import type {
    FilterCriteria,
    FilterOperators,
    PaginationOption,
    SortOption,
} from '../../../../domain/interfaces/query.interface';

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

export class MongoQueryMapper {
    public static toFilter<T>(filters?: FilterCriteria<T>): Record<string, unknown> {
        if (!filters) return {};

        const mongoFilter: Record<string, unknown> = {};

        for (const [rawKey, value] of Object.entries(filters)) {
            if (value === undefined) continue;

            if (rawKey.startsWith('$')) {
                throw new ValidationError(`Invalid filter field "${rawKey}".`);
            }

            const mongoKey = rawKey === 'id' ? '_id' : rawKey;

            if (this.isOperatorObject(value)) {
                mongoFilter[mongoKey] = this.mapOperators(mongoKey, value as FilterOperators<unknown>);
                continue;
            }

            if (mongoKey === '_id' && (typeof value !== 'string' || !RegexAdapter.isMongoId(value))) {
                throw new ValidationError(`Invalid id format: "${String(value)}".`);
            }

            mongoFilter[mongoKey] = value;
        }

        return mongoFilter;
    }

    public static toProjection(columns?: PropertyKey[]): Record<string, 0 | 1> | undefined {
        if (!columns || columns.length === 0) return undefined;

        const projection: Record<string, 0 | 1> = {};
        let includesId = false;

        for (const col of columns) {
            const key = String(col);
            if (key === 'id') {
                projection['_id'] = 1;
                includesId = true;
            } else {
                projection[key] = 1;
            }
        }

        if (!includesId) {
            projection['_id'] = 0;
        }

        return projection;
    }

    public static toSort<T>(sort?: SortOption<T>[]): Record<string, 1 | -1> | undefined {
        if (!sort || sort.length === 0) return undefined;

        const mongoSort: Record<string, 1 | -1> = {};

        for (const item of sort) {
            const key = String(item.field) === 'id' ? '_id' : String(item.field);
            mongoSort[key] = item.direction === 'desc' ? -1 : 1;
        }

        return mongoSort;
    }

    public static toPagination(pagination?: PaginationOption): {
        page: number;
        limit: number;
        skip: number;
    } {
        const rawPage = pagination?.page ?? 1;
        const rawLimit = pagination?.limit ?? 20;

        const page = Math.max(1, Math.floor(rawPage));
        const limit = Math.min(100, Math.max(1, Math.floor(rawLimit)));
        const skip = (page - 1) * limit;

        return { page, limit, skip };
    }

    public static mapLeanDocument<TProps, K extends keyof TProps>(
        doc: Record<string, unknown>
    ): Pick<TProps, K> {
        const mapped: Record<string, unknown> = {};

        for (const [key, value] of Object.entries(doc)) {
            if (key === '_id') {
                mapped['id'] = String(value);
            } else if (key !== '__v') {
                mapped[key] = value;
            }
        }

        return mapped as Pick<TProps, K>;
    }

    private static isOperatorObject(value: unknown): value is Record<string, unknown> {
        return (
            value !== null &&
            typeof value === 'object' &&
            !(value instanceof Date) &&
            !Array.isArray(value)
        );
    }

    private static mapOperators(
        mongoKey: string,
        operators: FilterOperators<unknown>
    ): Record<string, unknown> {
        const mongoOps: Record<string, unknown> = {};

        for (const [op, val] of Object.entries(operators)) {
            if (val === undefined) continue;

            if (!ALLOWED_OPERATORS.has(op)) {
                throw new ValidationError(`Unsupported filter operator "${op}".`);
            }

            if ((op === 'in' || op === 'nin') && !Array.isArray(val)) {
                throw new ValidationError(`Operator "${op}" requires an array.`);
            }

            if (mongoKey === '_id') {
                this.validateObjectIds(op, val);
            }

            if (op === 'contains') {
                if (typeof val !== 'string') {
                    throw new ValidationError('Operator "contains" requires a string.');
                }
                mongoOps['$regex'] = RegexAdapter.escapeRegex(val);
                mongoOps['$options'] = 'i';
            } else {
                mongoOps[`$${op}`] = val;
            }
        }

        if (Object.keys(mongoOps).length === 0) {
            throw new ValidationError(`Filter for "${mongoKey}" cannot be empty.`);
        }

        return mongoOps;
    }

    private static validateObjectIds(op: string, val: unknown): void {
        if (op === 'in' || op === 'nin') {
            for (const item of val as unknown[]) {
                if (typeof item !== 'string' || !RegexAdapter.isMongoId(item)) {
                    throw new ValidationError(`Invalid id format in "${op}": "${String(item)}".`);
                }
            }
            return;
        }

        if (typeof val !== 'string' || !RegexAdapter.isMongoId(val)) {
            throw new ValidationError(`Invalid id format: "${String(val)}".`);
        }
    }
}