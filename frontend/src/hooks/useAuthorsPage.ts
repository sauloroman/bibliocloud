import { useCallback, useEffect } from 'react';
import type {
  Author,
  CreateAuthorPayload,
  UpdateAuthorPayload,
} from '../types/author.types';
import { useAuthorsStore } from './useAuthorsStore';
import { useConfirmDialog } from './useConfirmDialog';
import { useModal } from './useModal';
import { useQueryControls } from './useQueryControls';

export const useAuthorsPage = () => {
  const {
    authors,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    startLoadingAuthors,
    startSavingAuthor,
    startEditingAuthor,
    startRemovingAuthor,
  } = useAuthorsStore();

  const formModal = useModal<Author>('author-form');
  const deleteDialog = useConfirmDialog<Author>('author-delete');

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

  const handleSaveAuthor = useCallback(
    async (payload: CreateAuthorPayload | UpdateAuthorPayload) => {
      if (formModal.selectedItem) {
        await startEditingAuthor(formModal.selectedItem.id, payload as UpdateAuthorPayload);
      } else {
        await startSavingAuthor(payload as CreateAuthorPayload);
      }
      formModal.close();
    },
    [formModal, startEditingAuthor, startSavingAuthor]
  );

  const handleConfirmDelete = useCallback(() => {
    return deleteDialog.confirm(async (author) => {
      await startRemovingAuthor(author.id);
    });
  }, [deleteDialog, startRemovingAuthor]);

  return {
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
  };
};
