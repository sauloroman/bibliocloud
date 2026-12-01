export type LoanStatus = 'active' | 'partial' | 'returned' | 'overdue';
export type ReturnCondition = 'good' | 'damaged';

export interface LoanItem {
  bookId: string;
  returned: boolean;
  returnDate: string | null;
  conditionOnReturn: ReturnCondition | null;
}

export interface Loan {
  id: string;
  studentId: string;
  loanDate: string;
  dueDate: string;
  status: LoanStatus;
  items: LoanItem[];
  notes?: string;
}

export interface CreateLoanPayload {
  studentId: string;
  bookIds: string[];
  loanDate?: string;
  dueDate: string;
  notes?: string;
}

export interface ReturnLoanItemInput {
  bookId: string;
  condition: ReturnCondition;
}

export interface ReturnLoanItemsPayload {
  items: ReturnLoanItemInput[];
  returnDate?: string;
  notes?: string | null;
}

export interface UpdateLoanPayload {
  dueDate?: string;
  status?: Exclude<LoanStatus, 'returned'>;
  notes?: string | null;
}

export interface MarkOverdueResult {
  updatedCount: number;
  loans: Loan[];
}
