import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type {
  Author,
  CreateAuthorPayload,
  UpdateAuthorPayload,
} from '../types/author.types';

export interface AuthorFormValues {
  fullName: string;
  nationality: string;
  birthDate: string;
  biography: string;
}

interface UseAuthorFormOptions {
  author: Author | null;
  onSubmit: (payload: CreateAuthorPayload | UpdateAuthorPayload) => Promise<void>;
}

export const useAuthorForm = ({ author, onSubmit }: UseAuthorFormOptions) => {
  const isEditing = author !== null;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthorFormValues>({
    defaultValues: {
      fullName: author?.fullName ?? '',
      nationality: author?.nationality ?? '',
      birthDate: author?.birthDate ? author.birthDate.slice(0, 10) : '',
      biography: author?.biography ?? '',
    },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    const cleanName = values.fullName.trim();
    const cleanNationality = values.nationality.trim();
    const cleanBiography = values.biography.trim();

    try {
      if (isEditing) {
        await onSubmit({
          fullName: cleanName,
          nationality: cleanNationality,
          birthDate: values.birthDate || null,
          biography: cleanBiography || null,
        });
      } else {
        await onSubmit({
          fullName: cleanName,
          nationality: cleanNationality,
          birthDate: values.birthDate || undefined,
          biography: cleanBiography || undefined,
        });
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo guardar el autor.';
      setSubmitError(message);
    }
  });

  const clearSubmitError = () => setSubmitError(null);

  return {
    isEditing,
    register,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  };
};
