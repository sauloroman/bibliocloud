export type StudentStatus = 'active' | 'suspended';

export interface Student {
    id: string;
    enrollmentCode: string;
    fullName: string;
    email: string;
    phone?: string | undefined;
    program: string;
    term: string;
    status: StudentStatus;
    registeredAt: Date;
}

export interface CreateStudent {
    id?: string | undefined;
    enrollmentCode: string;
    fullName: string;
    email: string;
    phone?: string | undefined;
    program: string;
    term: string;
    status?: StudentStatus | undefined;
    registeredAt?: Date | undefined;
}
