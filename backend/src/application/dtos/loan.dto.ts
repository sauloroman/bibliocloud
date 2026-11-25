import type { LoanStatus, ReturnCondition } from '../../domain/interfaces/loan.interface';

export interface CreateLoanDto {
  studentId: string;
  bookIds: string[];
  loanDate?: Date | undefined;
  dueDate: Date;
  notes?: string | undefined;
}

export interface ReturnLoanItemInput {
  bookId: string;
  condition: ReturnCondition;
}

export interface ReturnLoanItemsDto {
  loanId: string;
  items: ReturnLoanItemInput[];
  returnDate?: Date | undefined;
  notes?: string | null | undefined;
}

export interface UpdateLoanDto {
  id: string;
  dueDate?: Date | undefined;
  status?: Exclude<LoanStatus, 'returned'> | undefined;
  notes?: string | null | undefined;
}
