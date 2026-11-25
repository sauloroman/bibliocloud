import type { StudentStatus } from '../../domain/interfaces/student.interface';

export interface CreateStudentDto {
  enrollmentCode: string;
  fullName: string;
  email: string;
  phone?: string | undefined;
  program: string;
  term: string;
  status?: StudentStatus | undefined;
}

export interface UpdateStudentDto {
  id: string;
  enrollmentCode?: string | undefined;
  fullName?: string | undefined;
  email?: string | undefined;
  phone?: string | null | undefined;
  program?: string | undefined;
  term?: string | undefined;
  status?: StudentStatus | undefined;
}
