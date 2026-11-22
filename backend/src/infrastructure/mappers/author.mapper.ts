import { AuthorEntity } from "../../domain/entities/author.entity";
import { Author } from "../../domain/interfaces/author.interface";

type MongoAuthorDoc = Omit<Author, 'id'> & {
    _id: { toString(): string }
};

export class AuthorMapper {

    public static toEntity(doc: MongoAuthorDoc): AuthorEntity {
        return AuthorEntity.fromObject({
            id: doc._id.toString(),
            fullName: doc.fullName,
            nationality: doc.nationality,
            birthDate: doc.birthDate ?? undefined,
            biography: doc.biography ?? undefined,
            createdAt: doc.createdAt
        })
    }

    public static toPersistence(entity: AuthorEntity): Omit<Author, 'id'> {
        return {
            fullName: entity.fullName,
            nationality: entity.nationality,
            birthDate: entity.birthDate,
            biography: entity.biography,
            createdAt: entity.createdAt
        }
    }
}