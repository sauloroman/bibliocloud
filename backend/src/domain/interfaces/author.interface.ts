export interface Author {
    id: string;
    fullName: string;
    nationality: string;
    birthDate: Date | undefined;
    biography: string | undefined;
    createdAt: Date;
}

export interface CreateAuthorProps {
    id?: string | undefined;
    fullName: string;
    nationality: string;
    birthDate?: Date | undefined;
    biography?: string | undefined;
    createdAt?: Date | undefined;
}