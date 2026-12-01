export type StudentStatus = 'active' | 'suspended';

export interface Student {
  id: string;
  enrollmentCode: string;
  fullName: string;
  email: string;
  phone?: string;
  program: string;
  term: string;
  status: StudentStatus;
  registeredAt: string;
}

export interface CreateStudentPayload {
  enrollmentCode: string;
  fullName: string;
  email: string;
  phone?: string;
  program: string;
  term: string;
  status?: StudentStatus;
}

export interface UpdateStudentPayload {
  enrollmentCode?: string;
  fullName?: string;
  email?: string;
  phone?: string | null;
  program?: string;
  term?: string;
  status?: StudentStatus;
}
