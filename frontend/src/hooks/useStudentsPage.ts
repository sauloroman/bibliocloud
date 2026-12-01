import { useCallback, useEffect, useState } from 'react';
import type { FilterCriteria } from '../types/query.types';
import type {
  CreateStudentPayload,
  Student,
  StudentStatus,
  UpdateStudentPayload,
} from '../types/student.types';
import { useConfirmDialog } from './useConfirmDialog';
import { useModal } from './useModal';
import { useQueryControls } from './useQueryControls';
import { useStudentsStore } from './useStudentsStore';

export const useStudentsPage = () => {
  const {
    students,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    startLoadingStudents,
    startSavingStudent,
    startEditingStudent,
    startRemovingStudent,
  } = useStudentsStore();

  const [statusFilter, setStatusFilter] = useState<StudentStatus | ''>('');
  const formModal = useModal<Student>('student-form');
  const deleteDialog = useConfirmDialog<Student>('student-delete');

  const {
    searchTerm,
    debouncedSearch,
    page: currentPage,
    limit,
    sort,
    setPage,
    resetPage,
    handleSearchChange,
    handleToggleSort,
  } = useQueryControls<Student>({
    initialSort: { field: 'fullName', direction: 'asc' },
    initialLimit: 10,
  });

  useEffect(() => {
    const filters: FilterCriteria<Student> = {};

    if (debouncedSearch) {
      if (/^\d+$/.test(debouncedSearch)) {
        filters.enrollmentCode = { contains: debouncedSearch };
      } else {
        filters.fullName = { contains: debouncedSearch };
      }
    }

    if (statusFilter) {
      filters.status = statusFilter;
    }

    startLoadingStudents({
      filters,
      sort: sort ? [sort] : undefined,
      page: currentPage,
      limit,
    });
  }, [debouncedSearch, statusFilter, sort, currentPage, limit, startLoadingStudents]);

  const handleStatusChange = useCallback(
    (status: StudentStatus | '') => {
      setStatusFilter(status);
      resetPage();
    },
    [resetPage]
  );

  const handleSaveStudent = useCallback(
    async (payload: CreateStudentPayload | UpdateStudentPayload) => {
      if (formModal.selectedItem) {
        await startEditingStudent(
          formModal.selectedItem.id,
          payload as UpdateStudentPayload
        );
      } else {
        await startSavingStudent(payload as CreateStudentPayload);
      }
      formModal.close();
    },
    [formModal, startEditingStudent, startSavingStudent]
  );

  const handleConfirmDelete = useCallback(() => {
    return deleteDialog.confirm(async (student) => {
      await startRemovingStudent(student.id);
    });
  }, [deleteDialog, startRemovingStudent]);

  return {
    students,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    searchTerm,
    statusFilter,
    sort,
    formModal,
    deleteDialog,
    setPage,
    handleSearchChange,
    handleStatusChange,
    handleToggleSort,
    handleSaveStudent,
    handleConfirmDelete,
  };
};
