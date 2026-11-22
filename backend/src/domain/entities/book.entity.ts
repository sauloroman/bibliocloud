import { ValidationError } from '../errors/domain.error';
import type { Book, BookLocation, CreateBookProps } from '../interfaces/book.interface';

export class BookEntity {
  public readonly id: string;
  public title: string;
  public code: string;
  public authorIds: string[];
  public categories: string[];
  public publishedYear: number;
  public totalCopies: number;
  public availableCopies: number;
  public location: BookLocation;
  public readonly createdAt: Date;

  private constructor(props: Book) {
    this.id = props.id;
    this.title = props.title;
    this.code = props.code;
    this.authorIds = props.authorIds;
    this.categories = props.categories;
    this.publishedYear = props.publishedYear;
    this.totalCopies = props.totalCopies;
    this.availableCopies = props.availableCopies;
    this.location = props.location;
    this.createdAt = props.createdAt;
  }

  public static create(props: CreateBookProps): BookEntity {
    const title = props.title.trim();
    const code = props.code.trim();
    const aisle = props.location.aisle.trim();
    const shelf = props.location.shelf.trim();
    const authorIds = [...new Set(props.authorIds.map((id) => id.trim()).filter(Boolean))];
    const categories = [...new Set(props.categories.map((c) => c.trim()).filter(Boolean))];
    const availableCopies = props.availableCopies ?? props.totalCopies;

    if (!title) throw new ValidationError('Book title is required.');

    if (!code) throw new ValidationError('Book ISBN code is required.');

    if (authorIds.length === 0) {
      throw new ValidationError('Book must have at least one author.');
    }

    if (categories.length === 0) {
      throw new ValidationError('Book must have at least one category.');
    }

    if (!Number.isInteger(props.publishedYear) || props.publishedYear <= 0) {
      throw new ValidationError('Book publishedYear must be a valid positive integer.');
    }

    if (!Number.isInteger(props.totalCopies) || props.totalCopies < 1) {
      throw new ValidationError('Book totalCopies must be at least 1.');
    }

    if (!Number.isInteger(availableCopies) || availableCopies < 0) {
      throw new ValidationError('Book availableCopies cannot be negative.');
    }

    if (availableCopies > props.totalCopies) {
      throw new ValidationError('Book availableCopies cannot exceed totalCopies.');
    }

    if (!aisle || !shelf) {
      throw new ValidationError('Book location aisle and shelf are required.');
    }

    return new BookEntity({
      id: props.id ?? '',
      title,
      code,
      authorIds,
      categories,
      publishedYear: props.publishedYear,
      totalCopies: props.totalCopies,
      availableCopies,
      location: { aisle, shelf },
      createdAt: props.createdAt ?? new Date(),
    });
  }

  public static fromObject(props: Book): BookEntity {
    return new BookEntity(props);
  }
}
