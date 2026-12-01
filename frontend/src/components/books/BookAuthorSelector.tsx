import type { Author } from '../../types/author.types';
import { FormField } from '../common/FormField';

interface BookAuthorSelectorProps {
  authors: Author[];
  selectedIds: string[];
  error?: string | undefined;
  onChange: (nextIds: string[]) => void;
}

export const BookAuthorSelector = ({
  authors,
  selectedIds,
  error,
  onChange,
}: BookAuthorSelectorProps) => {
  const toggleAuthor = (authorId: string) => {
    if (selectedIds.includes(authorId)) {
      onChange(selectedIds.filter((id) => id !== authorId));
    } else {
      onChange([...selectedIds, authorId]);
    }
  };

  return (
    <FormField label="Autores" required error={error}>
      <div
        className={`max-h-36 space-y-1.5 overflow-y-auto rounded-lg border p-2.5 ${
          error ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 bg-slate-50/60'
        }`}
      >
        {authors.length === 0 ? (
          <p className="text-xs text-slate-400">No hay autores registrados.</p>
        ) : (
          authors.map((author) => {
            const checked = selectedIds.includes(author.id);
            return (
              <label
                key={author.id}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-xs text-slate-700 hover:bg-white"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAuthor(author.id)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="font-medium text-slate-800">{author.fullName}</span>
              </label>
            );
          })
        )}
      </div>
    </FormField>
  );
};
