import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type {
  Loan,
  ReturnCondition,
  ReturnLoanItemsPayload,
} from '../types/loan.types';
import { getTodayInputValue, toMiddayIsoDate } from '../utils/date.utils';

export interface ReturnLoanItemField {
  bookId: string;
  title: string;
  selected: boolean;
  condition: ReturnCondition;
}

export interface ReturnLoanFormValues {
  items: ReturnLoanItemField[];
  returnDate: string;
  notes: string;
}

interface UseReturnLoanFormOptions {
  loan: Loan;
  bookMap: Record<string, string>;
  onSubmit: (payload: ReturnLoanItemsPayload) => Promise<void>;
}

export const useReturnLoanForm = ({
  loan,
  bookMap,
  onSubmit,
}: UseReturnLoanFormOptions) => {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const pendingItems: ReturnLoanItemField[] = loan.items
    .filter((item) => !item.returned)
    .map((item) => ({
      bookId: item.bookId,
      title: bookMap[item.bookId] ?? item.bookId,
      selected: true,
      condition: 'good',
    }));

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ReturnLoanFormValues>({
    defaultValues: {
      items: pendingItems,
      returnDate: getTodayInputValue(),
      notes: loan.notes ?? '',
    },
  });

  const watchedItems = useWatch({ control, name: 'items' });
  const items = watchedItems ?? pendingItems;

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    const selectedItems = values.items.filter((item) => item.selected);
    if (selectedItems.length === 0) {
      setSubmitError('Selecciona al menos un libro pendiente para devolver.');
      return;
    }

    try {
      const trimmedNotes = values.notes.trim();
      const payload: ReturnLoanItemsPayload = {
        items: selectedItems.map((item) => ({
          bookId: item.bookId,
          condition: item.condition,
        })),
        ...(values.returnDate ? { returnDate: toMiddayIsoDate(values.returnDate) } : {}),
        notes: trimmedNotes ? trimmedNotes : null,
      };
      await onSubmit(payload);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo registrar la devolución.';
      setSubmitError(message);
    }
  });

  const clearSubmitError = () => setSubmitError(null);

  return {
    items,
    register,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  };
};
