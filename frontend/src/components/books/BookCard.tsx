import { BookOpen, MapPin, Pencil, Trash2, User } from 'lucide-react';
import type { Book } from '../../types/book.types';

interface BookCardProps {
  book: Book;
  authorNames: string[];
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export const BookCard = ({ book, authorNames, onEdit, onDelete }: BookCardProps) => {
  const isAvailable = book.availableCopies > 0;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
            <BookOpen className="h-3.5 w-3.5" />
            {book.publishedYear}
          </span>

          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              isAvailable
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {book.availableCopies} / {book.totalCopies} disp.
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-base font-semibold text-slate-900">
          {book.title}
        </h3>

        <p className="mt-1 font-mono text-xs text-slate-400">ISBN: {book.code}</p>

        <div className="mt-3 flex items-start gap-1.5 text-xs text-slate-600">
          <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>{authorNames.length > 0 ? authorNames.join(', ') : 'Autor no disponible'}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(book.categories ?? []).map((category) => (
            <span
              key={category}
              className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />
          <span>
            Pasillo {book.location?.aisle ?? '—'} · Estante {book.location?.shelf ?? '—'}
          </span>
        </div>

        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(book)}
            aria-label={`Editar ${book.title}`}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(book)}
            aria-label={`Eliminar ${book.title}`}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
