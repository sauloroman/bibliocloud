export interface Author {
  id: string;
  fullName: string;
  nationality: string;
  birthDate?: string;
  biography?: string;
  createdAt: string;
}

export interface CreateAuthorPayload {
  fullName: string;
  nationality: string;
  birthDate?: string;
  biography?: string;
}

export interface UpdateAuthorPayload {
  fullName?: string;
  nationality?: string;
  birthDate?: string | null;
  biography?: string | null;
}
