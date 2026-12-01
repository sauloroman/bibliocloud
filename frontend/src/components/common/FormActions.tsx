import { Loader2 } from 'lucide-react';

interface FormActionsProps {
  isSaving: boolean;
  submitLabel: string;
  cancelLabel?: string;
  onCancel: () => void;
}

export const FormActions = ({
  isSaving,
  submitLabel,
  cancelLabel = 'Cancelar',
  onCancel,
}: FormActionsProps) => {
  return (
    <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
      <button
        type="button"
        disabled={isSaving}
        onClick={onCancel}
        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
      >
        {cancelLabel}
      </button>

      <button
        type="submit"
        disabled={isSaving}
        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {submitLabel}
      </button>
    </div>
  );
};
