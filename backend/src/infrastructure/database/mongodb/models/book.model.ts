import { model, Schema, type Types } from 'mongoose';
import type { Book, BookLocation } from '../../../../domain/interfaces/book.interface';

export type BookSchemaType = Omit<Book, 'id' | 'authorIds'> & {
  authorIds: Types.ObjectId[];
};

const locationSchema = new Schema<BookLocation>(
  {
    aisle: { type: String, required: true, trim: true },
    shelf: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const bookSchema = new Schema<BookSchemaType>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    authorIds: {
      type: [Schema.Types.ObjectId],
      ref: 'Author',
      required: true,
    },
    categories: {
      type: [String],
      required: true,
    },
    publishedYear: {
      type: Number,
      required: true,
    },
    totalCopies: {
      type: Number,
      required: true,
      min: 1,
    },
    availableCopies: {
      type: Number,
      required: true,
      min: 0,
    },
    location: {
      type: locationSchema,
      required: true,
    },
    createdAt: {
      type: Date,
      default: () => new Date(),
    },
  },
  {
    collection: 'books',
    versionKey: false,
  }
);

export const BookModel = model('Book', bookSchema);
