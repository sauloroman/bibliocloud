export type LoanStatus = 'active' | 'partial' | 'returned' | 'overdue';
export type ReturnCondition = 'good' | 'damaged';

export interface LoanItem {
    bookId: string;
    returned: boolean;
    returnDate: Date | null;
    conditionOnReturn: ReturnCondition | null;
}

export interface Loan {
    id: string;
    studentId: string;
    loanDate: Date;
    dueDate: Date;
    status: LoanStatus;
    items: LoanItem[],
    notes?: string | undefined;
}

export interface CreateLoan {
    id?: string | undefined;
    studentId: string;
    bookIds: string[];
    loanDate?: Date | undefined;
    dueDate: Date;
    notes?: string | undefined;
}