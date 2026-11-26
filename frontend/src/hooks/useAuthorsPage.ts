import { useEffect } from 'react';
import type { Author } from '../types/author.types';
import { useAuthorsStore } from './useAuthorsStore';
import { useQueryControls } from './useQueryControls';

export const useAuthorsPage = () => {
  const { authors, total, page, totalPages, isLoading, errorMessage, startLoadingAuthors } =
    useAuthorsStore();

  const {
    searchTerm,
    debouncedSearch,
    page: currentPage,
    limit,
    sort,
    setPage,
    handleSearchChange,
    handleToggleSort,
  } = useQueryControls<Author>({
    initialSort: { field: 'fullName', direction: 'asc' },
    initialLimit: 10,
  });

  useEffect(() => {
    startLoadingAuthors({
      filters: debouncedSearch ? { fullName: { contains: debouncedSearch } } : undefined,
      sort: sort ? [sort] : undefined,
      page: currentPage,
      limit,
    });
  }, [debouncedSearch, sort, currentPage, limit, startLoadingAuthors]);

  return {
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
  };
};
