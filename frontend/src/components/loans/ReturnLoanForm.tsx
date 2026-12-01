import { useReturnLoanForm } from '../../hooks/useReturnLoanForm';
import type { Loan, ReturnLoanItemsPayload } from '../../types/loan.types';
import { AlertBanner } from '../common/AlertBanner';
import { FormActions } from '../common/FormActions';
import { FormField } from '../common/FormField';
import { FormInput } from '../common/FormInput';
import { FormTextarea } from '../common/FormTextarea';

interface ReturnLoanFormProps {
  loan: Loan;
  studentMap: Record<string, { fullName: string; enrollmentCode: string }>;
  bookMap: Record<string, string>;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: ReturnLoanItemsPayload) => Promise<void>;
}

export const ReturnLoanForm = ({
  loan,
  studentMap,
  bookMap,
  isSaving,
  onClose,
  onSubmit,
}: ReturnLoanFormProps) => {
  const {
    items,
    register,
    errors,
    submitError,
    clearSubmitError,
    handleFormSubmit,
  } = useReturnLoanForm({ loan, bookMap, onSubmit });

  const student = studentMap[loan.studentId];

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs">
        <span className="font-medium text-slate-500">Alumno: </span>
        <span className="font-semibold text-slate-900">
          {student ? `${student.fullName} (${student.enrollmentCode})` : loan.studentId}
        </span>
      </div>

      <AlertBanner variant="error" message={submitError} onClose={clearSubmitError} />

      <FormField label="Ejemplares pendientes por devolver" required>
        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/50 p-3">
          {items.length === 0 ? (
            <p className="text-xs text-slate-400">
              Todos los ejemplares de este préstamo ya fueron devueltos.
            </p>
          ) : (
            items.map((item, index) => (
              <div
                key={item.bookId}
                className="flex flex-col gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <label className="flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    {...register(`items.${index}.selected`)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-medium text-slate-800">{item.title}</span>
                </label>

                <select
                  aria-label={`Condición de ${item.title}`}
                  disabled={!item.selected}
                  {...register(`items.${index}.condition`)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
                >
                  <option value="good">Buen estado</option>
                  <option value="damaged">Dañado</option>
                </select>
              </div>
            ))
          )}
        </div>
      </FormField>

      <FormInput
        label="Fecha de devolución"
        type="date"
        error={errors.returnDate?.message}
        {...register('returnDate')}
      />

      <FormTextarea
        label="Notas"
        rows={2}
        placeholder="Observaciones sobre la devolución (opcional)"
        error={errors.notes?.message}
        {...register('notes')}
      />

      <FormActions
        isSaving={isSaving}
        submitLabel="Registrar devolución"
        onCancel={onClose}
      />
    </form>
  );
};
