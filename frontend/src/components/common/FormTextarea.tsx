import type { Ref, TextareaHTMLAttributes } from 'react';
import { FormField } from './FormField';

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  required?: boolean;
  error?: string | undefined;
  ref?: Ref<HTMLTextAreaElement>;
}

export const FormTextarea = ({
  label,
  required = false,
  error,
  className = '',
  ref,
  ...textareaProps
}: FormTextareaProps) => {
  return (
    <FormField label={label} required={required} error={error}>
      <textarea
        ref={ref}
        {...textareaProps}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none ${
          error
            ? 'border-rose-300 bg-rose-50/30 focus:border-rose-500'
            : 'border-slate-200 bg-white focus:border-indigo-500'
        } ${className}`}
      />
    </FormField>
  );
};
