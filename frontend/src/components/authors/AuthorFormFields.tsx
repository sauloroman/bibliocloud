import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { AuthorFormValues } from '../../hooks/useAuthorForm';
import { FormInput } from '../common/FormInput';
import { FormTextarea } from '../common/FormTextarea';

interface AuthorFormFieldsProps {
  register: UseFormRegister<AuthorFormValues>;
  errors: FieldErrors<AuthorFormValues>;
}

export const AuthorFormFields = ({ register, errors }: AuthorFormFieldsProps) => {
  return (
    <>
      <FormInput
        label="Nombre completo"
        required
        placeholder="Ej. Robert C. Martin"
        error={errors.fullName?.message}
        {...register('fullName', {
          validate: (value) =>
            value.trim().length >= 2 ||
            'El nombre completo debe tener al menos 2 caracteres.',
        })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Nacionalidad"
          required
          placeholder="Ej. United States"
          error={errors.nationality?.message}
          {...register('nationality', {
            validate: (value) =>
              value.trim().length > 0 || 'La nacionalidad es obligatoria.',
          })}
        />

        <FormInput
          label="Fecha de nacimiento"
          type="date"
          error={errors.birthDate?.message}
          {...register('birthDate', {
            validate: (value) => {
              if (!value) return true;
              const date = new Date(value);
              if (Number.isNaN(date.getTime())) return 'Fecha de nacimiento inválida.';
              return date <= new Date() || 'La fecha no puede estar en el futuro.';
            },
          })}
        />
      </div>

      <FormTextarea
        label="Biografía"
        rows={3}
        placeholder="Breve reseña bibliográfica..."
        error={errors.biography?.message}
        {...register('biography')}
      />
    </>
  );
};
