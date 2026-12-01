import { Plus } from 'lucide-react';
import { useMemo } from 'react';
import { AuthorFormModal } from '../components/authors/AuthorFormModal';
import { getAuthorColumns } from '../components/authors/authorColumns';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { DataTable } from '../components/common/DataTable';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { useAuthorsPage } from '../hooks/useAuthorsPage';

export const AuthorsPage = () => {
  const {
    authors,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    searchTerm,
    sort,
    formModal,
    deleteDialog,
    setPage,
    handleSearchChange,
    handleToggleSort,
    handleSaveAuthor,
    handleConfirmDelete,
  } = useAuthorsPage();

  const columns = useMemo(
    () =>
      getAuthorColumns({
        onEdit: formModal.open,
        onDelete: deleteDialog.requestConfirm,
      }),
    [formModal.open, deleteDialog.requestConfirm]
  );

  return (
    <section>
      <PageHeader
        title="Autores"
        description="Directorio de autores registrados en el catálogo escolar."
        totalLabel={`${total} autores`}
        actions={
          <button
            type="button"
            onClick={() => formModal.open()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Nuevo autor
          </button>
        }
      />

      <SearchBar
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Buscar autor por nombre..."
      />

      <DataTable
        columns={columns}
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

      <AuthorFormModal
        isOpen={formModal.isOpen}
        author={formModal.selectedItem}
        isSaving={isSaving}
        onClose={formModal.close}
        onSubmit={handleSaveAuthor}
      />

      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Eliminar autor"
        message={`¿Seguro que deseas eliminar a "${deleteDialog.target?.fullName ?? ''}"? Esta acción no se puede deshacer.`}
        isLoading={deleteDialog.isConfirming}
        errorMessage={deleteDialog.errorMessage}
        onConfirm={handleConfirmDelete}
        onCancel={deleteDialog.cancel}
      />
    </section>
  );
};
