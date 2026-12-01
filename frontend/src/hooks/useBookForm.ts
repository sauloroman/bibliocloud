import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../types/book.types';

export interface BookFormValues {
  title: string;
  code: string;
  authorIds: string[];
  categoriesText: string;
  publishedYear: string;
  totalCopies: string;
  availableCopies: string;
  aisle: string;
  shelf: string;
}

interface UseBookFormOptions {
  book: Book | null;
  onSubmit: (payload: CreateBookPayload | UpdateBookPayload) => Promise<void>;
}

export const useBookForm = ({ book, onSubmit }: UseBookFormOptions) => {
  const isEditing = book !== null;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<BookFormValues>({
    defaultValues: {
      title: book?.title ?? '',
      code: book?.code ?? '',
      authorIds: book?.authorIds ?? [],
      categoriesText: book?.categories.join(', ') ?? '',
      publishedYear: book ? String(book.publishedYear) : String(new Date().getFullYear()),
      totalCopies: book ? String(book.totalCopies) : '1',
      availableCopies: book ? String(book.availableCopies) : '',
      aisle: book?.location.aisle ?? '',
      shelf: book?.location.shelf ?? '',
    },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    const categories = [
      ...new Set(
        values.categoriesText
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      ),
    ];

    const totalCopies = Number(values.totalCopies);
    const availableCopiesRaw = values.availableCopies.trim();
    const availableCopies =
      availableCopiesRaw !== '' ? Number(availableCopiesRaw) : undefined;

    try {
      const payload: CreateBookPayload | UpdateBookPayload = {
        title: values.title.trim(),
        code: values.code.trim(),
        authorIds: values.authorIds,
        categories,
        publishedYear: Number(values.publishedYear),
        totalCopies,
        ...(availableCopies !== undefined ? { availableCopies } : {}),
        location: {
          aisle: values.aisle.trim(),
          shelf: values.shelf.trim(),
        },
      };

      await onSubmit(payload);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo guardar el libro.';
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
