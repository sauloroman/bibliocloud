import { Plus } from 'lucide-react';
import { BookCardList } from '../components/books/BookCardList';
import { BookFormModal } from '../components/books/BookFormModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { useBooksPage } from '../hooks/useBooksPage';

export const BooksPage = () => {
  const {
    books,
    authors,
    authorMap,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    searchTerm,
    onlyAvailable,
    formModal,
    deleteDialog,
    setPage,
    handleSearchChange,
    handleToggleOnlyAvailable,
    handleSaveBook,
    handleConfirmDelete,
  } = useBooksPage();

  return (
    <section>
      <PageHeader
        title="Catálogo de Libros"
        description="Consulta el acervo bibliográfico, su ubicación en estantería y ejemplares disponibles."
        totalLabel={`${total} libros`}
        actions={
          <button
            type="button"
            onClick={() => formModal.open()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Nuevo libro
          </button>
        }
      />

      <SearchBar
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Buscar libro por título..."
      >
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => handleToggleOnlyAvailable(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          Solo disponibles
        </label>
      </SearchBar>

      <BookCardList
        books={books}
        authorMap={authorMap}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onEdit={formModal.open}
        onDelete={deleteDialog.requestConfirm}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        total={total}
        onPageChange={setPage}
      />

      <BookFormModal
        isOpen={formModal.isOpen}
        book={formModal.selectedItem}
        authors={authors}
        isSaving={isSaving}
        onClose={formModal.close}
        onSubmit={handleSaveBook}
      />

      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Eliminar libro"
        message={`¿Seguro que deseas eliminar "${deleteDialog.target?.title ?? ''}"? Esta acción no se puede deshacer.`}
        isLoading={deleteDialog.isConfirming}
        errorMessage={deleteDialog.errorMessage}
        onConfirm={handleConfirmDelete}
        onCancel={deleteDialog.cancel}
      />
    </section>
  );
};
