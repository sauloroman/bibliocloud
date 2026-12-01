import { Pencil, Trash2 } from 'lucide-react';
import type { Author } from '../../types/author.types';

interface AuthorTableActionsProps {
  author: Author;
  onEdit: (author: Author) => void;
  onDelete: (author: Author) => void;
}

export const AuthorTableActions = ({
  author,
  onEdit,
  onDelete,
}: AuthorTableActionsProps) => {
  return (
    <div className="inline-flex items-center justify-end gap-1">
      <button
        type="button"
        onClick={() => onEdit(author)}
        aria-label={`Editar a ${author.fullName}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
      >
        <Pencil className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => onDelete(author)}
        aria-label={`Eliminar a ${author.fullName}`}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};
