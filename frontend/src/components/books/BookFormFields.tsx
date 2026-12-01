import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormWatch,
} from 'react-hook-form';
import type { BookFormValues } from '../../hooks/useBookForm';
import type { Author } from '../../types/author.types';
import { FormInput } from '../common/FormInput';
import { BookAuthorSelector } from './BookAuthorSelector';

interface BookFormFieldsProps {
  isEditing: boolean;
  authors: Author[];
  register: UseFormRegister<BookFormValues>;
  control: Control<BookFormValues>;
  watch: UseFormWatch<BookFormValues>;
  errors: FieldErrors<BookFormValues>;
}

const ISBN13_REGEX = /^97[89]\d{10}$/;

export const BookFormFields = ({
  isEditing,
  authors,
  register,
  control,
  watch,
  errors,
}: BookFormFieldsProps) => {
  const totalCopiesValue = Number(watch('totalCopies'));

  return (
    <>
      <FormInput
        label="Título de la obra"
        required
        placeholder="Ej. Clean Code"
        error={errors.title?.message}
        {...register('title', {
          validate: (value) => value.trim().length > 0 || 'El título es obligatorio.',
        })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Código ISBN-13"
          required
          placeholder="Ej. 978-0132350884"
          error={errors.code?.message}
          {...register('code', {
            validate: (value) => {
              const digits = value.replace(/[-\s]/g, '');
              return ISBN13_REGEX.test(digits) || 'Ingresa un ISBN-13 válido (978/979...).';
            },
          })}
        />

        <FormInput
          label="Año de publicación"
          type="number"
          required
          error={errors.publishedYear?.message}
          {...register('publishedYear', {
            validate: (value) => {
              const year = Number(value);
              const maxYear = new Date().getFullYear();
              if (!Number.isInteger(year) || year <= 0) {
                return 'Ingresa un año válido.';
              }
              return year <= maxYear || `El año no puede ser mayor a ${maxYear}.`;
            },
          })}
        />
      </div>

      <Controller
        name="authorIds"
        control={control}
        rules={{
          validate: (ids) => ids.length > 0 || 'Selecciona al menos un autor.',
        }}
        render={({ field }) => (
          <BookAuthorSelector
            authors={authors}
            selectedIds={field.value}
            error={errors.authorIds?.message}
            onChange={field.onChange}
          />
        )}
      />

      <FormInput
        label="Categorías (separadas por coma)"
        required
        placeholder="Ej. Software Engineering, Programming"
        error={errors.categoriesText?.message}
        {...register('categoriesText', {
          validate: (value) => {
            const list = value
              .split(',')
              .map((c) => c.trim())
              .filter(Boolean);
            return list.length > 0 || 'Ingresa al menos una categoría.';
          },
        })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Copias totales"
          type="number"
          required
          min={1}
          error={errors.totalCopies?.message}
          {...register('totalCopies', {
            validate: (value) => {
              const num = Number(value);
              return (Number.isInteger(num) && num >= 1) || 'Mínimo 1 copia total.';
            },
          })}
        />

        <FormInput
          label={isEditing ? 'Copias disponibles' : 'Copias disponibles (opcional)'}
          type="number"
          min={0}
          placeholder="Igual a copias totales"
          error={errors.availableCopies?.message}
          {...register('availableCopies', {
            validate: (value) => {
              if (value.trim() === '') return true;
              const num = Number(value);
              if (!Number.isInteger(num) || num < 0) {
                return 'Debe ser un entero >= 0.';
              }
              if (Number.isInteger(totalCopiesValue) && num > totalCopiesValue) {
                return 'No puede superar las copias totales.';
              }
              return true;
            },
          })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormInput
          label="Pasillo / Sección"
          required
          placeholder="Ej. A-01"
          error={errors.aisle?.message}
          {...register('aisle', {
            validate: (value) => value.trim().length > 0 || 'El pasillo es obligatorio.',
          })}
        />

        <FormInput
          label="Estante"
          required
          placeholder="Ej. S-03"
          error={errors.shelf?.message}
          {...register('shelf', {
            validate: (value) => value.trim().length > 0 || 'El estante es obligatorio.',
          })}
        />
      </div>
    </>
  );
};
