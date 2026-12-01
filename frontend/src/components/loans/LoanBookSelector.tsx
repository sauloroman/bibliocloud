import type { Book } from '../../types/book.types';
import { FormField } from '../common/FormField';

interface LoanBookSelectorProps {
  books: Book[];
  selectedIds: string[];
  error?: string | undefined;
  onChange: (nextIds: string[]) => void;
}

export const LoanBookSelector = ({
  books,
  selectedIds,
  error,
  onChange,
}: LoanBookSelectorProps) => {
  const toggleBook = (book: Book) => {
    if (book.availableCopies <= 0 && !selectedIds.includes(book.id)) return;

    if (selectedIds.includes(book.id)) {
      onChange(selectedIds.filter((id) => id !== book.id));
    } else {
      onChange([...selectedIds, book.id]);
    }
  };

  return (
    <FormField label="Libros a prestar" required error={error}>
      <div
        className={`max-h-40 space-y-1.5 overflow-y-auto rounded-lg border p-2.5 ${
          error ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 bg-slate-50/60'
        }`}
      >
        {books.length === 0 ? (
          <p className="text-xs text-slate-400">No hay libros registrados en el catálogo.</p>
        ) : (
          books.map((book) => {
            const checked = selectedIds.includes(book.id);
            const unavailable = book.availableCopies <= 0 && !checked;

            return (
              <label
                key={book.id}
                className={`flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-xs ${
                  unavailable
                    ? 'cursor-not-allowed text-slate-400 opacity-65'
                    : 'cursor-pointer text-slate-700 hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={unavailable}
                    onChange={() => toggleBook(book)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
                  />
                  <span className="font-medium text-slate-800">{book.title}</span>
                </span>

                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    book.availableCopies > 0
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-200/70 text-slate-500'
                  }`}
                >
                  {book.availableCopies > 0
                    ? `${book.availableCopies} disp.`
                    : 'Sin existencias'}
                </span>
              </label>
            );
          })
        )}
      </div>
    </FormField>
  );
};
