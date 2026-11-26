import { DataTable, type TableColumn } from '../components/common/DataTable';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { useAuthorsPage } from '../hooks/useAuthorsPage';
import type { Author } from '../types/author.types';

const formatDate = (value?: string) => {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const AUTHOR_COLUMNS: TableColumn<Author>[] = [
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
];

export const AuthorsPage = () => {
  const {
    authors,
    total,
    page,
    totalPages,
    isLoading,
    errorMessage,
    searchTerm,
    sort,
    setPage,
    handleSearchChange,
    handleToggleSort,
  } = useAuthorsPage();

  return (
    <section>
      <PageHeader
        title="Autores"
        description="Directorio de autores registrados en el catálogo escolar."
        totalLabel={`${total} autores`}
      />

      <SearchBar
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Buscar autor por nombre..."
      />

      <DataTable
        columns={AUTHOR_COLUMNS}
        data={authors}
        rowKey={(author) => author.id}
        isLoading={isLoading}
        errorMessage={errorMessage}
        emptyMessage="No se encontraron autores."
        sort={sort}
        onSortChange={handleToggleSort}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        total={total}
        onPageChange={setPage}
      />
    </section>
  );
};
