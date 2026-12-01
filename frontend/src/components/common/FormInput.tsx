import type { InputHTMLAttributes, Ref } from 'react';
import { FormField } from './FormField';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  error?: string | undefined;
  ref?: Ref<HTMLInputElement>;
}

export const FormInput = ({
  label,
  required = false,
  error,
  className = '',
  ref,
  ...inputProps
}: FormInputProps) => {
  return (
    <FormField label={label} required={required} error={error}>
      <input
        ref={ref}
        {...inputProps}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none ${
          error
            ? 'border-rose-300 bg-rose-50/30 focus:border-rose-500'
            : 'border-slate-200 bg-white focus:border-indigo-500'
        } ${className}`}
      />
    </FormField>
  );
};
