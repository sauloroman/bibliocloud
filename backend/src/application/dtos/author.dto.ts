export interface CreateAuthorDto {
    fullName: string;
    nationality: string;
    birthDate?: Date | undefined;
    biography?: string | undefined;
}