import type {
  FilterCriteria,
  PaginatedResult,
  QueryOptions,
} from '../interfaces/query.interface';

export abstract class BaseDatasource<TEntity, TProps> {
  abstract create(entity: TEntity): Promise<TEntity>;
  abstract findById(id: string): Promise<TEntity | null>;
  abstract findOne(filters: FilterCriteria<TProps>): Promise<TEntity | null>;
  abstract findEntities(filters?: FilterCriteria<TProps>): Promise<TEntity[]>;
  abstract findMany<K extends keyof TProps = keyof TProps>(
    options?: QueryOptions<TProps, K>
  ): Promise<PaginatedResult<Pick<TProps, K>>>;
  abstract update(entity: TEntity): Promise<TEntity>;
  abstract deleteById(id: string): Promise<boolean>;
}
