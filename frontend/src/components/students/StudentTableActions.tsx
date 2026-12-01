import { Pencil, Trash2 } from 'lucide-react';
import type { Student } from '../../types/student.types';

interface StudentTableActionsProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export const StudentTableActions = ({
  student,
  onEdit,
  onDelete,
}: StudentTableActionsProps) => {
  return (
    <div className="inline-flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => onEdit(student)}
        aria-label={`Editar a ${student.fullName}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
      >
        <Pencil className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(student)}
        aria-label={`Eliminar a ${student.fullName}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};
