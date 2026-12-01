import type { Author } from '../../types/author.types';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../../types/book.types';
import { Modal } from '../common/Modal';
import { BookForm } from './BookForm';

interface BookFormModalProps {
  isOpen: boolean;
  book: Book | null;
  authors: Author[];
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateBookPayload | UpdateBookPayload) => Promise<void>;
}

export const BookFormModal = ({
  isOpen,
  book,
  authors,
  isSaving,
  onClose,
  onSubmit,
}: BookFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title={book ? 'Editar libro' : 'Nuevo libro'}
      description={
        book
          ? 'Actualiza los datos o existencias del libro en MongoDB Atlas.'
          : 'Registra un nuevo título en el catálogo bibliográfico.'
      }
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      {isOpen && (
        <BookForm
          key={book?.id ?? 'new'}
          book={book}
          authors={authors}
          isSaving={isSaving}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
};
