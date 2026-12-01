import { useBookForm } from '../../hooks/useBookForm';
import type { Author } from '../../types/author.types';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../../types/book.types';
import { AlertBanner } from '../common/AlertBanner';
import { FormActions } from '../common/FormActions';
import { BookFormFields } from './BookFormFields';

interface BookFormProps {
  book: Book | null;
  authors: Author[];
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateBookPayload | UpdateBookPayload) => Promise<void>;
}

export const BookForm = ({
  book,
  authors,
  isSaving,
  onClose,
  onSubmit,
}: BookFormProps) => {
  const {
    isEditing,
    register,
    control,
    watch,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  } = useBookForm({ book, onSubmit });

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <AlertBanner variant="error" message={submitError} onClose={clearSubmitError} />

      <BookFormFields
        isEditing={isEditing}
        authors={authors}
        register={register}
        control={control}
        watch={watch}
        errors={errors}
      />

      <FormActions
        isSaving={isSaving}
        submitLabel={isEditing ? 'Guardar cambios' : 'Registrar libro'}
        onCancel={onClose}
      />
    </form>
  );
};
