export type SortDirection = 'asc' | 'desc';

export interface FilterOperators<T> {
  eq?: T;
  ne?: T;
  gt?: T;
  gte?: T;
  lt?: T;
  lte?: T;
  in?: T[];
  nin?: T[];
  contains?: string;
}

type UnwrapFilterType<T> = NonNullable<T> extends Array<infer U> ? U : NonNullable<T>;

export type FilterValue<T> =
  | UnwrapFilterType<T>
  | FilterOperators<UnwrapFilterType<T>>;

export type FilterCriteria<T> = {
  [K in keyof T]?: FilterValue<T[K]>;
};

export interface SortOption<T> {
  field: keyof T;
  direction: SortDirection;
}

export interface QueryPayload<T, K extends keyof T = keyof T> {
  filters?: FilterCriteria<T>;
  columns?: K[];
  sort?: SortOption<T>[];
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
