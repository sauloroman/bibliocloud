import { Loader2 } from 'lucide-react';
import type { Book } from '../../types/book.types';
import { BookCard } from './BookCard';

interface BookCardListProps {
  books: Book[];
  authorMap: Record<string, string>;
  isLoading: boolean;
  errorMessage: string | null;
  emptyMessage?: string;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export const BookCardList = ({
  books,
  authorMap,
  isLoading,
  errorMessage,
  emptyMessage = 'No se encontraron libros con los filtros actuales.',
  onEdit,
  onDelete,
}: BookCardListProps) => {
  if (errorMessage) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        {errorMessage}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-14 text-sm text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-indigo-600" />
        Cargando libros...
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white py-14 text-center text-sm text-slate-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          authorNames={(book.authorIds ?? []).map((id) => authorMap[id] ?? id)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
