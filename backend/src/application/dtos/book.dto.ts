import type { BookLocation } from '../../domain/interfaces/book.interface';

export interface CreateBookDto {
  title: string;
  code: string;
  authorIds: string[];
  categories: string[];
  publishedYear: number;
  totalCopies: number;
  availableCopies?: number | undefined;
  location: BookLocation;
}

export interface UpdateBookLocationDto {
  aisle?: string | undefined;
  shelf?: string | undefined;
}

export interface UpdateBookDto {
  id: string;
  title?: string | undefined;
  code?: string | undefined;
  authorIds?: string[] | undefined;
  categories?: string[] | undefined;
  publishedYear?: number | undefined;
  totalCopies?: number | undefined;
  availableCopies?: number | undefined;
  location?: UpdateBookLocationDto | undefined;
}
