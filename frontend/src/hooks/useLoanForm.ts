import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type {
  CreateLoanPayload,
  Loan,
  LoanStatus,
  UpdateLoanPayload,
} from '../types/loan.types';
import {
  addDaysInputValue,
  getTodayInputValue,
  toDateInputValue,
  toMiddayIsoDate,
} from '../utils/date.utils';

export interface LoanFormValues {
  studentId: string;
  bookIds: string[];
  loanDate: string;
  dueDate: string;
  status: Exclude<LoanStatus, 'returned'>;
  notes: string;
}

interface UseLoanFormOptions {
  loan: Loan | null;
  onSubmit: (payload: CreateLoanPayload | UpdateLoanPayload) => Promise<void>;
}

export const useLoanForm = ({ loan, onSubmit }: UseLoanFormOptions) => {
  const isEditing = loan !== null;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LoanFormValues>({
    defaultValues: {
      studentId: loan?.studentId ?? '',
      bookIds: loan?.items.map((item) => item.bookId) ?? [],
      loanDate: loan ? toDateInputValue(loan.loanDate) : getTodayInputValue(),
      dueDate: loan ? toDateInputValue(loan.dueDate) : addDaysInputValue(7),
      status: loan && loan.status !== 'returned' ? loan.status : 'active',
      notes: loan?.notes ?? '',
    },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    try {
      if (isEditing) {
        const trimmedNotes = values.notes.trim();
        const payload: UpdateLoanPayload = {
          dueDate: toMiddayIsoDate(values.dueDate),
          status: values.status,
          notes: trimmedNotes ? trimmedNotes : null,
        };
        await onSubmit(payload);
      } else {
        const trimmedNotes = values.notes.trim();
        const payload: CreateLoanPayload = {
          studentId: values.studentId,
          bookIds: values.bookIds,
          dueDate: toMiddayIsoDate(values.dueDate),
          ...(values.loanDate ? { loanDate: toMiddayIsoDate(values.loanDate) } : {}),
          ...(trimmedNotes ? { notes: trimmedNotes } : {}),
        };
        await onSubmit(payload);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo guardar el préstamo.';
      setSubmitError(message);
    }
  });

  const clearSubmitError = () => setSubmitError(null);

  return {
    isEditing,
    register,
    control,
    watch,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  };
};
