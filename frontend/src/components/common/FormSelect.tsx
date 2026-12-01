import type { ReactNode, Ref, SelectHTMLAttributes } from 'react';
import { FormField } from './FormField';

interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  required?: boolean;
  error?: string | undefined;
  ref?: Ref<HTMLSelectElement>;
  children: ReactNode;
}

export const FormSelect = ({
  label,
  required = false,
  error,
  className = '',
  ref,
  children,
  ...selectProps
}: FormSelectProps) => {
  return (
    <FormField label={label} required={required} error={error}>
      <select
        ref={ref}
        {...selectProps}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none ${
          error
            ? 'border-rose-300 bg-rose-50/30 focus:border-rose-500'
            : 'border-slate-200 bg-white focus:border-indigo-500'
        } ${className}`}
      >
        {children}
      </select>
    </FormField>
  );
};
