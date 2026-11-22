export type SortDirection = 'asc' | 'desc';

export interface FilterOperators<T> {
  eq?: T | undefined;
  ne?: T | undefined;
  gt?: T | undefined;
  gte?: T | undefined;
  lt?: T | undefined;
  lte?: T | undefined;
  in?: T[] | undefined;
  nin?: T[] | undefined;
  contains?: string | undefined;
}

type UnwrapFilterType<T> = NonNullable<T> extends Array<infer U> ? U : NonNullable<T>;

export type FilterValue<T> =
  | UnwrapFilterType<T>
  | FilterOperators<UnwrapFilterType<T>>;

export type FilterCriteria<T> = {
  [K in keyof T]?: FilterValue<T[K]> | undefined;
};

export interface SortOption<T> {
  field: keyof T;
  direction: SortDirection;
}

export interface PaginationOption {
  page?: number | undefined;
  limit?: number | undefined;
}

export interface QueryOptions<T, K extends keyof T = keyof T> {
  filters?: FilterCriteria<T> | undefined;
  columns?: K[] | undefined;
  sort?: SortOption<T>[] | undefined;
  pagination?: PaginationOption | undefined;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
