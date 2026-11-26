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
