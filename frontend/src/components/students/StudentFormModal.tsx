import type {
  CreateStudentPayload,
  Student,
  UpdateStudentPayload,
} from '../../types/student.types';
import { Modal } from '../common/Modal';
import { StudentForm } from './StudentForm';

interface StudentFormModalProps {
  isOpen: boolean;
  student: Student | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateStudentPayload | UpdateStudentPayload) => Promise<void>;
}

export const StudentFormModal = ({
  isOpen,
  student,
  isSaving,
  onClose,
  onSubmit,
}: StudentFormModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title={student ? 'Editar alumno' : 'Nuevo alumno'}
      description={
        student
          ? 'Actualiza los datos o estado de cuenta del alumno.'
          : 'Registra un nuevo alumno en el padrón.'
      }
      onClose={onClose}
    >
      {isOpen && (
        <StudentForm
          key={student?.id ?? 'new'}
          student={student}
          isSaving={isSaving}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
};
