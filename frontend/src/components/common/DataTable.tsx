import { ArrowDown, ArrowUp, ArrowUpDown, Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';
import type { SortOption } from '../../types/query.types';

export interface TableColumn<T> {
  key: string;
  label: string;
  sortField?: keyof T;
  className?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  isLoading?: boolean;
  errorMessage?: string | null;
  emptyMessage?: string;
  sort?: SortOption<T>;
  onSortChange?: (field: keyof T) => void;
}

export const DataTable = <T,>({
  columns,
  data,
  rowKey,
  isLoading = false,
  errorMessage = null,
  emptyMessage = 'No se encontraron registros.',
  sort,
  onSortChange,
}: DataTableProps<T>) => {
  const renderSortIcon = (field: keyof T) => {
    if (!sort || sort.field !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-indigo-400" />;
    }
    return sort.direction === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-indigo-600" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-indigo-600" />
    );
  };

  if (errorMessage) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        {errorMessage}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="border-b border-indigo-100 bg-indigo-50/80">
            <tr>
              {columns.map((col) => {
                const isSortable = Boolean(col.sortField && onSortChange);

                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={`px-4 py-3 text-xs font-semibold tracking-wider text-indigo-900/80 uppercase ${
                      col.className ?? ''
                    }`}
                  >
                    {isSortable && col.sortField ? (
                      <button
                        type="button"
                        onClick={() => onSortChange?.(col.sortField!)}
                        className="inline-flex items-center gap-1.5 hover:text-indigo-950"
                      >
                        <span>{col.label}</span>
                        {renderSortIcon(col.sortField)}
                      </button>
                    ) : (
                      col.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-500">
                  <div className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                    <span>Cargando datos desde MongoDB Atlas...</span>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={rowKey(row)} className="transition-colors hover:bg-slate-50/70">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3.5 text-slate-700 ${col.className ?? ''}`}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
