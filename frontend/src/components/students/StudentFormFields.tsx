import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { StudentFormValues } from '../../hooks/useStudentForm';
import { FormInput } from '../common/FormInput';
import { FormSelect } from '../common/FormSelect';

interface StudentFormFieldsProps {
  register: UseFormRegister<StudentFormValues>;
  errors: FieldErrors<StudentFormValues>;
}

const ENROLLMENT_REGEX = /^[a-zA-Z0-9-]{4,20}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,20}$/;

export const StudentFormFields = ({ register, errors }: StudentFormFieldsProps) => {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Matrícula"
          required
          placeholder="Ej. 240642"
          error={errors.enrollmentCode?.message}
          {...register('enrollmentCode', {
            validate: (value) =>
              ENROLLMENT_REGEX.test(value.trim()) ||
              'Matrícula inválida (4 a 20 caracteres alfanuméricos).',
          })}
        />

        <FormSelect label="Estado" required error={errors.status?.message} {...register('status')}>
          <option value="active">Activo</option>
          <option value="suspended">Suspendido</option>
        </FormSelect>
      </div>

      <FormInput
        label="Nombre completo"
        required
        placeholder="Ej. Saulo Román Santillán Nava"
        error={errors.fullName?.message}
        {...register('fullName', {
          validate: (value) =>
            value.trim().length >= 2 ||
            'El nombre completo debe tener al menos 2 caracteres.',
        })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Correo institucional"
          type="email"
          required
          placeholder="Ej. 240642@utags.edu.mx"
          error={errors.email?.message}
          {...register('email', {
            validate: (value) =>
              EMAIL_REGEX.test(value.trim()) || 'Ingresa un correo electrónico válido.',
          })}
        />

        <FormInput
          label="Teléfono"
          placeholder="Ej. 449-123-4567"
          error={errors.phone?.message}
          {...register('phone', {
            validate: (value) => {
              const trimmed = value.trim();
              if (!trimmed) return true;
              return PHONE_REGEX.test(trimmed) || 'Formato de teléfono inválido.';
            },
          })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Carrera / Programa"
          required
          placeholder="Ej. Ingeniería en TI"
          error={errors.program?.message}
          {...register('program', {
            validate: (value) => value.trim().length > 0 || 'La carrera es obligatoria.',
          })}
        />

        <FormInput
          label="Cuatrimestre / Grado"
          required
          placeholder="Ej. 7° Cuatrimestre"
          error={errors.term?.message}
          {...register('term', {
            validate: (value) =>
              value.trim().length > 0 || 'El cuatrimestre es obligatorio.',
          })}
        />
      </div>
    </>
  );
};
