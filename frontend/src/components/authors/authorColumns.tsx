import type { Author } from '../../types/author.types';
import type { TableColumn } from '../common/DataTable';
import { AuthorTableActions } from './AuthorTableActions';

interface GetAuthorColumnsOptions {
  onEdit: (author: Author) => void;
  onDelete: (author: Author) => void;
}

const formatDate = (value?: string) => {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getAuthorColumns = ({
  onEdit,
  onDelete,
}: GetAuthorColumnsOptions): TableColumn<Author>[] => [
  {
    key: 'fullName',
    label: 'Nombre',
    sortField: 'fullName',
    render: (author) => <span className="font-medium text-slate-900">{author.fullName}</span>,
  },
  {
    key: 'nationality',
    label: 'Nacionalidad',
    sortField: 'nationality',
    render: (author) => author.nationality,
  },
  {
    key: 'birthDate',
    label: 'Nacimiento',
    render: (author) => formatDate(author.birthDate),
  },
  {
    key: 'biography',
    label: 'Biografía',
    render: (author) => (
      <p className="max-w-md truncate text-slate-500">{author.biography ?? '—'}</p>
    ),
  },
  {
    key: 'createdAt',
    label: 'Registro',
    sortField: 'createdAt',
    render: (author) => formatDate(author.createdAt),
  },
  {
    key: 'actions',
    label: 'Acciones',
    className: 'text-right',
    render: (author) => (
      <AuthorTableActions author={author} onEdit={onEdit} onDelete={onDelete} />
    ),
  },
];
