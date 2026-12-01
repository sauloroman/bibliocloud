import type {
  Author,
  CreateAuthorPayload,
  UpdateAuthorPayload,
} from '../../types/author.types';
import { Modal } from '../common/Modal';
import { AuthorForm } from './AuthorForm';

interface AuthorFormModalProps {
  isOpen: boolean;
  author: Author | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateAuthorPayload | UpdateAuthorPayload) => Promise<void>;
}

export const AuthorFormModal = ({
  isOpen,
  author,
  isSaving,
  onClose,
  onSubmit,
}: AuthorFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title={author ? 'Editar autor' : 'Nuevo autor'}
      description={
        author
          ? 'Actualiza los datos del autor en MongoDB Atlas.'
          : 'Registra un nuevo autor en el catálogo.'
      }
      onClose={onClose}
    >
      {isOpen && (
        <AuthorForm
          key={author?.id ?? 'new'}
          author={author}
          isSaving={isSaving}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
};
