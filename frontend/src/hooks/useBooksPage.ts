import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Book, CreateBookPayload, UpdateBookPayload } from '../types/book.types';
import type { FilterCriteria } from '../types/query.types';
import { useAuthorsStore } from './useAuthorsStore';
import { useBooksStore } from './useBooksStore';
import { useConfirmDialog } from './useConfirmDialog';
import { useModal } from './useModal';
import { useQueryControls } from './useQueryControls';

export const useBooksPage = () => {
  const {
    books,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    startLoadingBooks,
    startSavingBook,
    startEditingBook,
    startRemovingBook,
  } = useBooksStore();
  const { authors, startLoadingAuthors } = useAuthorsStore();
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const formModal = useModal<Book>('book-form');
  const deleteDialog = useConfirmDialog<Book>('book-delete');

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

  const handleToggleOnlyAvailable = useCallback(
    (checked: boolean) => {
      setOnlyAvailable(checked);
      resetPage();
    },
    [resetPage]
  );

  const handleSaveBook = useCallback(
    async (payload: CreateBookPayload | UpdateBookPayload) => {
      if (formModal.selectedItem) {
        await startEditingBook(formModal.selectedItem.id, payload as UpdateBookPayload);
      } else {
        await startSavingBook(payload as CreateBookPayload);
      }
      formModal.close();
    },
    [formModal, startEditingBook, startSavingBook]
  );

  const handleConfirmDelete = useCallback(() => {
    return deleteDialog.confirm(async (book) => {
      await startRemovingBook(book.id);
    });
  }, [deleteDialog, startRemovingBook]);

  return {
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
  };
};
