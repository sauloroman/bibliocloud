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
