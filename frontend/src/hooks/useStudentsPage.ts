import { useEffect, useState } from 'react';
import type { FilterCriteria } from '../types/query.types';
import type { Student, StudentStatus } from '../types/student.types';
import { useQueryControls } from './useQueryControls';
import { useStudentsStore } from './useStudentsStore';

export const useStudentsPage = () => {
  const { students, total, page, totalPages, isLoading, errorMessage, startLoadingStudents } =
    useStudentsStore();
  const [statusFilter, setStatusFilter] = useState<StudentStatus | ''>('');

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

  const handleStatusChange = (status: StudentStatus | '') => {
    setStatusFilter(status);
    resetPage();
  };

  return {
    students,
    total,
    page,
    totalPages,
    isLoading,
    errorMessage,
    searchTerm,
    statusFilter,
    sort,
    setPage,
    handleSearchChange,
    handleStatusChange,
    handleToggleSort,
  };
};
