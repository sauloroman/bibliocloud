import { Controller, type Control, type FieldErrors, type UseFormRegister, type UseFormWatch } from 'react-hook-form';
import type { LoanFormValues } from '../../hooks/useLoanForm';
import type { Book } from '../../types/book.types';
import type { Loan } from '../../types/loan.types';
import type { Student } from '../../types/student.types';
import { FormInput } from '../common/FormInput';
import { FormSelect } from '../common/FormSelect';
import { FormTextarea } from '../common/FormTextarea';
import { LoanBookSelector } from './LoanBookSelector';
import { LoanItemsList } from './LoanItemsList';

interface LoanFormFieldsProps {
  isEditing: boolean;
  loan: Loan | null;
  students: Student[];
  books: Book[];
  studentMap: Record<string, { fullName: string; enrollmentCode: string }>;
  bookMap: Record<string, string>;
  register: UseFormRegister<LoanFormValues>;
  control: Control<LoanFormValues>;
  watch: UseFormWatch<LoanFormValues>;
  errors: FieldErrors<LoanFormValues>;
}

export const LoanFormFields = ({
  isEditing,
  loan,
  students,
  books,
  studentMap,
  bookMap,
  register,
  control,
  watch,
  errors,
}: LoanFormFieldsProps) => {
  const loanDateValue = watch('loanDate');
  const currentStudent = loan ? studentMap[loan.studentId] : undefined;

  return (
    <>
      {isEditing && loan ? (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
          <div>
            <span className="font-medium text-slate-500">Alumno: </span>
            <span className="font-semibold text-slate-900">
              {currentStudent
                ? `${currentStudent.fullName} (${currentStudent.enrollmentCode})`
                : loan.studentId}
            </span>
          </div>
          <div>
            <p className="mb-1 font-medium text-slate-500">Ejemplares incluidos:</p>
            <LoanItemsList items={loan.items} bookMap={bookMap} />
          </div>
        </div>
      ) : (
        <>
          <FormSelect
            label="Alumno"
            required
            error={errors.studentId?.message}
            {...register('studentId', {
              required: 'Selecciona un alumno activo.',
            })}
          >
            <option value="">Selecciona un alumno...</option>
            {students.map((student) => (
              <option
                key={student.id}
                value={student.id}
                disabled={student.status !== 'active'}
              >
                {student.fullName} ({student.enrollmentCode})
                {student.status !== 'active' ? ' - Suspendido' : ''}
              </option>
            ))}
          </FormSelect>

          <Controller
            name="bookIds"
            control={control}
            rules={{
              validate: (value) =>
                value.length > 0 || 'Selecciona al menos un libro disponible.',
            }}
            render={({ field }) => (
              <LoanBookSelector
                books={books}
                selectedIds={field.value}
                error={errors.bookIds?.message}
                onChange={field.onChange}
              />
            )}
          />
        </>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {isEditing ? (
          <FormSelect
            label="Estado del préstamo"
            required
            error={errors.status?.message}
            {...register('status', {
              required: 'El estado es obligatorio.',
            })}
          >
            <option value="active">Activo</option>
            <option value="partial">Parcial</option>
            <option value="overdue">Vencido</option>
          </FormSelect>
        ) : (
          <FormInput
            label="Fecha de préstamo"
            type="date"
            error={errors.loanDate?.message}
            {...register('loanDate')}
          />
        )}

        <FormInput
          label="Fecha límite de entrega"
          type="date"
          required
          error={errors.dueDate?.message}
          {...register('dueDate', {
            required: 'La fecha límite es obligatoria.',
            validate: (value) => {
              if (!loanDateValue) return true;
              return (
                value > loanDateValue ||
                'La fecha límite debe ser posterior a la fecha de préstamo.'
              );
            },
          })}
        />
      </div>

      <FormTextarea
        label="Notas"
        rows={2}
        placeholder="Observaciones del préstamo (opcional)"
        error={errors.notes?.message}
        {...register('notes')}
      />
    </>
  );
};
