import { AuthorDatasource } from "../../domain/datasources/author.datasource";
import { AuthorEntity } from "../../domain/entities/author.entity";
import { Author } from "../../domain/interfaces/author.interface";
import { FilterCriteria, QueryOptions, PaginatedResult } from "../../domain/interfaces/query.interface";
import { AuthorRepository } from "../../domain/repositories/author.repository";

export class AuthorRepositoryImpl implements AuthorRepository {

    constructor(private readonly datasource: AuthorDatasource) { }

    public create(entity: AuthorEntity): Promise<AuthorEntity> {
        return this.datasource.create(entity);
    }

    public findById(id: string): Promise<AuthorEntity | null> {
        return this.datasource.findById(id);
    }

    public findOne(filters: FilterCriteria<Author>): Promise<AuthorEntity | null> {
        return this.datasource.findOne(filters);
    }

    public findEntities(filters?: FilterCriteria<Author> | undefined): Promise<AuthorEntity[]> {
        return this.datasource.findEntities(filters);
    }

    public findMany<K extends keyof Author = keyof Author>(options?: QueryOptions<Author, K> | undefined): Promise<PaginatedResult<Pick<Author, K>>> {
        return this.datasource.findMany(options);
    }

    public update(entity: AuthorEntity): Promise<AuthorEntity> {
        return this.datasource.update(entity);
    }

    public deleteById(id: string): Promise<boolean> {
        return this.datasource.deleteById(id);
    }
}