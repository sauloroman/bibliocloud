import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type {
  CreateStudentPayload,
  Student,
  StudentStatus,
  UpdateStudentPayload,
} from '../types/student.types';

export interface StudentFormValues {
  enrollmentCode: string;
  fullName: string;
  email: string;
  phone: string;
  program: string;
  term: string;
  status: StudentStatus;
}

interface UseStudentFormOptions {
  student: Student | null;
  onSubmit: (payload: CreateStudentPayload | UpdateStudentPayload) => Promise<void>;
}

export const useStudentForm = ({ student, onSubmit }: UseStudentFormOptions) => {
  const isEditing = student !== null;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentFormValues>({
    defaultValues: {
      enrollmentCode: student?.enrollmentCode ?? '',
      fullName: student?.fullName ?? '',
      email: student?.email ?? '',
      phone: student?.phone ?? '',
      program: student?.program ?? '',
      term: student?.term ?? '',
      status: student?.status ?? 'active',
    },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    const cleanPhone = values.phone.trim();

    try {
      if (isEditing) {
        await onSubmit({
          enrollmentCode: values.enrollmentCode.trim(),
          fullName: values.fullName.trim(),
          email: values.email.trim().toLowerCase(),
          phone: cleanPhone || null,
          program: values.program.trim(),
          term: values.term.trim(),
          status: values.status,
        });
      } else {
        await onSubmit({
          enrollmentCode: values.enrollmentCode.trim(),
          fullName: values.fullName.trim(),
          email: values.email.trim().toLowerCase(),
          phone: cleanPhone || undefined,
          program: values.program.trim(),
          term: values.term.trim(),
          status: values.status,
        });
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo guardar el alumno.';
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
