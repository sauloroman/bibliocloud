import { useEffect, useMemo, useState } from 'react';
import type { Book } from '../types/book.types';
import type { FilterCriteria } from '../types/query.types';
import { useAuthorsStore } from './useAuthorsStore';
import { useBooksStore } from './useBooksStore';
import { useQueryControls } from './useQueryControls';

export const useBooksPage = () => {
  const { books, total, page, totalPages, isLoading, errorMessage, startLoadingBooks } =
    useBooksStore();
  const { authors, startLoadingAuthors } = useAuthorsStore();
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const {
    searchTerm,
    debouncedSearch,
    page: currentPage,
    limit,
    sort,
    setPage,
    resetPage,
    handleSearchChange,
  } = useQueryControls<Book>({
    initialSort: { field: 'title', direction: 'asc' },
    initialLimit: 9,
  });

  useEffect(() => {
    startLoadingAuthors({
      columns: ['id', 'fullName'],
      limit: 100,
    });
  }, [startLoadingAuthors]);

  useEffect(() => {
    const filters: FilterCriteria<Book> = {};

    if (debouncedSearch) {
      filters.title = { contains: debouncedSearch };
    }

    if (onlyAvailable) {
      filters.availableCopies = { gt: 0 };
    }

    startLoadingBooks({
      filters,
      sort: sort ? [sort] : undefined,
      page: currentPage,
      limit,
    });
  }, [debouncedSearch, onlyAvailable, sort, currentPage, limit, startLoadingBooks]);

  const authorMap = useMemo(() => {
    return authors.reduce<Record<string, string>>((acc, author) => {
      acc[author.id] = author.fullName;
      return acc;
    }, {});
  }, [authors]);

  const handleToggleOnlyAvailable = (checked: boolean) => {
    setOnlyAvailable(checked);
    resetPage();
  };

  return {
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
  };
};
