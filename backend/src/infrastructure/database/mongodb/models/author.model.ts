import { model, Schema } from "mongoose";
import type { Author } from "../../../../domain/interfaces/author.interface";

const authorSchema = new Schema<Omit<Author, 'id'>>(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        nationality: {
            type: String,
            required: true,
            trim: true,
        },
        birthDate: {
            type: Date,
            required: false,
        },
        biography: {
            type: String,
            required: false,
            trim: true,
        },
        createdAt: {
            type: Date,
            default: () => new Date(),
        },
    },
    {
        collection: 'authors',
        versionKey: false,
    }
);

export const AuthorModel = model('Author', authorSchema);