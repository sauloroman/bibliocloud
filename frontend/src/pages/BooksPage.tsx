import { BookCardList } from '../components/books/BookCardList';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { useBooksPage } from '../hooks/useBooksPage';

export const BooksPage = () => {
  const {
    books,
    authorMap,
    total,
    page,
    totalPages,
    isLoading,
    errorMessage,
    searchTerm,
    onlyAvailable,
    setPage,
    handleSearchChange,
    handleToggleOnlyAvailable,
  } = useBooksPage();

  return (
    <section>
      <PageHeader
        title="Catálogo de Libros"
        description="Consulta el acervo bibliográfico, su ubicación en estantería y ejemplares disponibles."
        totalLabel={`${total} libros`}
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
