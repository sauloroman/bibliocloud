import { ValidationError } from '../errors/domain.error';
import type { CreateStudent, Student, StudentStatus } from '../interfaces/student.interface';

export class StudentEntity {
    public readonly id: string;
    public enrollmentCode: string;
    public fullName: string;
    public email: string;
    public phone?: string | undefined;
    public program: string;
    public term: string;
    public status: StudentStatus;
    public readonly registeredAt: Date;

    private constructor(props: Student) {
        this.id = props.id;
        this.enrollmentCode = props.enrollmentCode;
        this.fullName = props.fullName;
        this.email = props.email;
        this.phone = props.phone;
        this.program = props.program;
        this.term = props.term;
        this.status = props.status;
        this.registeredAt = props.registeredAt;
    }

    public static create(props: CreateStudent): StudentEntity {
        const enrollmentCode = props.enrollmentCode.trim();
        const fullName = props.fullName.trim();
        const email = props.email.trim().toLowerCase();
        const program = props.program.trim();
        const term = props.term.trim();
        const phone = props.phone?.trim();

        if (!enrollmentCode) throw new ValidationError('Student enrollmentCode is required.');

        if (!fullName) throw new ValidationError('Student fullName is required.');

        if (!email || !email.includes('@')) {
            throw new ValidationError('A valid student email is required.');
        }

        if (!program) throw new ValidationError('Student program is required.');

        if (!term) throw new ValidationError('Student term is required.');

        return new StudentEntity({
            id: props.id ?? '',
            enrollmentCode,
            fullName,
            email,
            phone: phone || undefined,
            program,
            term,
            status: props.status ?? 'active',
            registeredAt: props.registeredAt ?? new Date(),
        });
    }

    public static fromObject(props: Student): StudentEntity {
        return new StudentEntity(props);
    }
}