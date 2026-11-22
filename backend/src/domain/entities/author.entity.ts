import { ValidationError } from "../errors/domain.error";
import type { Author, CreateAuthorProps } from "../interfaces/author.interface";

export class AuthorEntity {
    public id: string;
    public fullName: string;
    public nationality: string;
    public birthDate: Date | undefined;
    public biography: string | undefined;
    public readonly createdAt: Date;

    private constructor(props: Author) {
        this.id = props.id;
        this.fullName = props.fullName;
        this.nationality = props.nationality;
        this.birthDate = props.birthDate;
        this.biography = props.biography;
        this.createdAt = props.createdAt;
    }

    public static create({ id, fullName, nationality, biography, birthDate, createdAt }: CreateAuthorProps) {
        const fulleNameFormatted = fullName.trim();
        const nationalityFormatted = nationality.trim();

        if (!fulleNameFormatted) {
            throw new ValidationError('Author fullname is required');
        }

        if (!nationalityFormatted) {
            throw new ValidationError('Author nationality is required');
        }

        if (birthDate && Number.isNaN(birthDate.getTime())) {
            throw new ValidationError('Author birthDate is invalid');
        }

        const biographyFormatted = biography?.trim();

        return new AuthorEntity({
            id: id ?? '',
            fullName: fulleNameFormatted,
            nationality: nationalityFormatted,
            birthDate: birthDate || undefined,
            biography: biographyFormatted || undefined,
            createdAt: createdAt ?? new Date()
        })
    }

    public static fromObject(props: Author): AuthorEntity {
        return new AuthorEntity(props);
    }
}