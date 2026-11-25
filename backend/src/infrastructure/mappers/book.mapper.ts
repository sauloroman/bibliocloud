import { Types } from 'mongoose';
import { BookEntity } from '../../domain/entities/book.entity';
import type { BookSchemaType } from '../database/mongodb/models/book.model';

type MongoBookDoc = BookSchemaType & {
  _id: { toString(): string };
};

export class BookMapper {
  public static toEntity(doc: MongoBookDoc): BookEntity {
    return BookEntity.fromObject({
      id: doc._id.toString(),
      title: doc.title,
      code: doc.code,
      authorIds: doc.authorIds.map((authorId) => authorId.toString()),
      categories: [...doc.categories],
      publishedYear: doc.publishedYear,
      totalCopies: doc.totalCopies,
      availableCopies: doc.availableCopies,
      location: {
        aisle: doc.location.aisle,
        shelf: doc.location.shelf,
      },
      createdAt: doc.createdAt,
    });
  }

  public static toPersistence(entity: BookEntity): BookSchemaType {
    return {
      title: entity.title,
      code: entity.code,
      authorIds: entity.authorIds.map((authorId) => new Types.ObjectId(authorId)),
      categories: [...entity.categories],
      publishedYear: entity.publishedYear,
      totalCopies: entity.totalCopies,
      availableCopies: entity.availableCopies,
      location: {
        aisle: entity.location.aisle,
        shelf: entity.location.shelf,
      },
      createdAt: entity.createdAt,
    };
  }
}
