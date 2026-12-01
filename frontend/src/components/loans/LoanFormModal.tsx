import type { Book } from '../../types/book.types';
import type {
  CreateLoanPayload,
  Loan,
  UpdateLoanPayload,
} from '../../types/loan.types';
import type { Student } from '../../types/student.types';
import { Modal } from '../common/Modal';
import { LoanForm } from './LoanForm';

interface LoanFormModalProps {
  isOpen: boolean;
  loan: Loan | null;
  students: Student[];
  books: Book[];
  studentMap: Record<string, { fullName: string; enrollmentCode: string }>;
  bookMap: Record<string, string>;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateLoanPayload | UpdateLoanPayload) => Promise<void>;
}

export const LoanFormModal = ({
  isOpen,
  loan,
  students,
  books,
  studentMap,
  bookMap,
  isSaving,
  onClose,
  onSubmit,
}: LoanFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title={loan ? 'Editar préstamo' : 'Nuevo préstamo'}
      description={
        loan
          ? 'Actualiza la fecha límite, estado o notas del préstamo.'
          : 'Asigna uno o más libros disponibles a un alumno activo.'
      }
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      {isOpen && (
        <LoanForm
          key={loan?.id ?? 'new'}
          loan={loan}
          students={students}
          books={books}
          studentMap={studentMap}
          bookMap={bookMap}
          isSaving={isSaving}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
};
