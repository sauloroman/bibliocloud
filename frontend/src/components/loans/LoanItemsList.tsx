import type { LoanItem } from '../../types/loan.types';

interface LoanItemsListProps {
  items: LoanItem[];
  bookMap: Record<string, string>;
}

export const LoanItemsList = ({ items, bookMap }: LoanItemsListProps) => {
  return (
    <ul className="space-y-1">
      {(items ?? []).map((item) => (
        <li key={item.bookId} className="flex items-center gap-2 text-xs">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              item.returned ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
          <span className="font-medium text-slate-800">
            {bookMap[item.bookId] ?? item.bookId}
          </span>
          <span className="text-slate-400">
            {item.returned
              ? `(${item.conditionOnReturn === 'damaged' ? 'Dañado' : 'Buen estado'})`
              : '(Pendiente)'}
          </span>
        </li>
      ))}
    </ul>
  );
};
