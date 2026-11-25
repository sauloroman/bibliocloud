export interface CreateAuthorDto {
  fullName: string;
  nationality: string;
  birthDate?: Date | undefined;
  biography?: string | undefined;
}

export interface UpdateAuthorDto {
  id: string;
  fullName?: string | undefined;
  nationality?: string | undefined;
  birthDate?: Date | null | undefined;
  biography?: string | null | undefined;
}
