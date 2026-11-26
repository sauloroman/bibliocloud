import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  totalLabel?: string;
  actions?: ReactNode;
}

export const PageHeader = ({
  title,
  description,
  totalLabel,
  actions,
}: PageHeaderProps) => {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          {totalLabel && (
            <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              {totalLabel}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>

      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
};
