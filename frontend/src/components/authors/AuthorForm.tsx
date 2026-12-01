import { useAuthorForm } from '../../hooks/useAuthorForm';
import type {
  Author,
  CreateAuthorPayload,
  UpdateAuthorPayload,
} from '../../types/author.types';
import { AlertBanner } from '../common/AlertBanner';
import { FormActions } from '../common/FormActions';
import { AuthorFormFields } from './AuthorFormFields';

interface AuthorFormProps {
  author: Author | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateAuthorPayload | UpdateAuthorPayload) => Promise<void>;
}

export const AuthorForm = ({
  author,
  isSaving,
  onClose,
  onSubmit,
}: AuthorFormProps) => {
  const {
    isEditing,
    register,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  } = useAuthorForm({ author, onSubmit });

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <AlertBanner variant="error" message={submitError} onClose={clearSubmitError} />

      <AuthorFormFields register={register} errors={errors} />

      <FormActions
        isSaving={isSaving}
        submitLabel={isEditing ? 'Guardar cambios' : 'Registrar autor'}
        onCancel={onClose}
      />
    </form>
  );
};
