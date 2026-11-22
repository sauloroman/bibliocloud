import { ValidationError } from '../errors/domain.error';
import type { CreateLoan, Loan, LoanItem, LoanStatus } from '../interfaces/loan.interface';

export class LoanEntity {
    public readonly id: string;
    public readonly studentId: string;
    public readonly loanDate: Date;
    public dueDate: Date;
    public status: LoanStatus;
    public items: LoanItem[];
    public notes?: string | undefined;

    private constructor(props: Loan) {
        this.id = props.id;
        this.studentId = props.studentId;
        this.loanDate = props.loanDate;
        this.dueDate = props.dueDate;
        this.status = props.status;
        this.items = props.items;
        this.notes = props.notes;
    }

    public static create(props: CreateLoan): LoanEntity {
        const studentId = props.studentId.trim();
        const loanDate = props.loanDate ?? new Date();
        const uniqueBookIds = [...new Set(props.bookIds.map((id) => id.trim()).filter(Boolean))];

        if (!studentId) throw new ValidationError('Loan studentId is required.');

        if (uniqueBookIds.length === 0) {
            throw new ValidationError('Loan must contain at least one book.');
        }

        if (Number.isNaN(loanDate.getTime()) || Number.isNaN(props.dueDate.getTime())) {
            throw new ValidationError('Loan dates must be valid.');
        }

        if (props.dueDate < loanDate) {
            throw new ValidationError('Loan dueDate cannot be earlier than loanDate.');
        }

        const items: LoanItem[] = uniqueBookIds.map((bookId) => ({
            bookId,
            returned: false,
            returnDate: null,
            conditionOnReturn: null,
        }));

        const notes = props.notes?.trim();

        return new LoanEntity({
            id: props.id ?? '',
            studentId,
            loanDate,
            dueDate: props.dueDate,
            status: 'active',
            items,
            notes: notes || undefined,
        });
    }

    public static fromObject(props: Loan): LoanEntity {
        return new LoanEntity(props);
    }
}