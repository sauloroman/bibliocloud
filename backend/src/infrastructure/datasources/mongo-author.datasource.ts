import { RegexAdapter } from "../../config/plugin/regex.adapter";
import { AuthorDatasource } from "../../domain/datasources/author.datasource";
import { AuthorEntity } from "../../domain/entities/author.entity";
import { Author } from "../../domain/interfaces/author.interface";
import { FilterCriteria, QueryOptions, PaginatedResult } from "../../domain/interfaces/query.interface";

import { AuthorMapper } from "../mappers/author.mapper";
import { MongoQueryMapper } from "../database/mongodb/mappers/mongo-query.mapper";
import { AuthorModel } from "../database/mongodb/models/author.model";
import { NotFoundError } from "../../domain/errors/domain.error";

export class MongoAuthorDatasource extends AuthorDatasource {

    public async create(entity: AuthorEntity): Promise<AuthorEntity> {
        const data = AuthorMapper.toPersistence(entity);
        const created = await AuthorModel.create(data);
        return AuthorMapper.toEntity(created);
    }

    public async findById(id: string): Promise<AuthorEntity | null> {
        if (!RegexAdapter.isMongoId(id)) return null;

        const doc = await AuthorModel.findById(id);
        return doc ? AuthorMapper.toEntity(doc) : null;
    }

    public async findOne(filters: FilterCriteria<Author>): Promise<AuthorEntity | null> {
        const mongoFilter = MongoQueryMapper.toFilter(filters);
        const doc = await AuthorModel.findOne(mongoFilter);
        return doc ? AuthorMapper.toEntity(doc) : null;
    }

    public async findEntities(filters?: FilterCriteria<Author> | undefined): Promise<AuthorEntity[]> {
        const mongoFilter = MongoQueryMapper.toFilter(filters);
        const docs = await AuthorModel.find(mongoFilter);
        return docs.map(AuthorMapper.toEntity);
    }

    public async findMany<K extends keyof Author = keyof Author>(options?: QueryOptions<Author, K> | undefined): Promise<PaginatedResult<Pick<Author, K>>> {
        const mongoFilter = MongoQueryMapper.toFilter(options?.filters);
        const projection = MongoQueryMapper.toProjection(options?.columns);
        const sort = MongoQueryMapper.toSort(options?.sort);
        const { page, limit, skip } = MongoQueryMapper.toPagination(options?.pagination);

        const query = AuthorModel.find(mongoFilter);
        if (projection) query.select(projection);
        if (sort) query.sort(sort);
        query.skip(skip).limit(limit);

        const [docs, total] = await Promise.all([
            query.lean<Record<string, unknown>[]>(),
            AuthorModel.countDocuments(mongoFilter)
        ]);

        const data = docs.map(doc => MongoQueryMapper.mapLeanDocument<Author, K>(doc));
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

        return {
            data,
            total,
            page,
            limit,
            totalPages,
        }
    }

    public async update(entity: AuthorEntity): Promise<AuthorEntity> {
        if (!RegexAdapter.isMongoId(entity.id)) {
            throw new NotFoundError(`Author with id ${entity.id} not found.`);
        }

        const data = AuthorMapper.toPersistence(entity);

        const updated = await AuthorModel.findByIdAndUpdate(entity.id, data, {
            returnDocument: 'after',
            runValidators: true
        });

        if (!updated) {
            throw new NotFoundError(`Author with id ${entity.id} not found`);
        }

        return AuthorMapper.toEntity(updated);
    }

    public async deleteById(id: string): Promise<boolean> {
        if (!RegexAdapter.isMongoId(id)) return false;

        const deleted = await AuthorModel.findByIdAndDelete(id);
        return deleted !== null;
    }

}