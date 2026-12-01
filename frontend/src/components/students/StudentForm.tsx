import { useStudentForm } from '../../hooks/useStudentForm';
import type {
  CreateStudentPayload,
  Student,
  UpdateStudentPayload,
} from '../../types/student.types';
import { AlertBanner } from '../common/AlertBanner';
import { FormActions } from '../common/FormActions';
import { StudentFormFields } from './StudentFormFields';

interface StudentFormProps {
  student: Student | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateStudentPayload | UpdateStudentPayload) => Promise<void>;
}

export const StudentForm = ({
  student,
  isSaving,
  onClose,
  onSubmit,
}: StudentFormProps) => {
  const {
    isEditing,
    register,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  } = useStudentForm({ student, onSubmit });

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <AlertBanner variant="error" message={submitError} onClose={clearSubmitError} />

      <StudentFormFields register={register} errors={errors} />

      <FormActions
        isSaving={isSaving}
        submitLabel={isEditing ? 'Guardar cambios' : 'Registrar alumno'}
        onCancel={onClose}
      />
    </form>
  );
};
