import { useLoanForm } from '../../hooks/useLoanForm';
import type { Book } from '../../types/book.types';
import type {
  CreateLoanPayload,
  Loan,
  UpdateLoanPayload,
} from '../../types/loan.types';
import type { Student } from '../../types/student.types';
import { AlertBanner } from '../common/AlertBanner';
import { FormActions } from '../common/FormActions';
import { LoanFormFields } from './LoanFormFields';

interface LoanFormProps {
  loan: Loan | null;
  students: Student[];
  books: Book[];
  studentMap: Record<string, { fullName: string; enrollmentCode: string }>;
  bookMap: Record<string, string>;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateLoanPayload | UpdateLoanPayload) => Promise<void>;
}

export const LoanForm = ({
  loan,
  students,
  books,
  studentMap,
  bookMap,
  isSaving,
  onClose,
  onSubmit,
}: LoanFormProps) => {
  const {
    isEditing,
    register,
    control,
    watch,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  } = useLoanForm({ loan, onSubmit });

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <AlertBanner variant="error" message={submitError} onClose={clearSubmitError} />

      <LoanFormFields
        isEditing={isEditing}
        loan={loan}
        students={students}
        books={books}
        studentMap={studentMap}
        bookMap={bookMap}
        register={register}
        control={control}
        watch={watch}
        errors={errors}
      />

      <FormActions
        isSaving={isSaving}
        submitLabel={isEditing ? 'Guardar cambios' : 'Registrar préstamo'}
        onCancel={onClose}
      />
    </form>
  );
};
