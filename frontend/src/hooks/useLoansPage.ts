import { useEffect, useMemo, useState } from 'react';
import type { Loan, LoanStatus } from '../types/loan.types';
import type { FilterCriteria } from '../types/query.types';
import { useBooksStore } from './useBooksStore';
import { useLoansStore } from './useLoansStore';
import { useQueryControls } from './useQueryControls';
import { useStudentsStore } from './useStudentsStore';

export const useLoansPage = () => {
  const { loans, total, page, totalPages, isLoading, errorMessage, startLoadingLoans } =
    useLoansStore();
  const { students, startLoadingStudents } = useStudentsStore();
  const { books, startLoadingBooks } = useBooksStore();
  const [statusFilter, setStatusFilter] = useState<LoanStatus | ''>('');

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
  } = useQueryControls<Loan>({
    initialSort: { field: 'dueDate', direction: 'asc' },
    initialLimit: 10,
  });

  useEffect(() => {
    startLoadingStudents({ columns: ['id', 'fullName', 'enrollmentCode'], limit: 100 });
    startLoadingBooks({ columns: ['id', 'title'], limit: 100 });
  }, [startLoadingStudents, startLoadingBooks]);

  const studentMap = useMemo(() => {
    return students.reduce<Record<string, { fullName: string; enrollmentCode: string }>>(
      (acc, student) => {
        acc[student.id] = {
          fullName: student.fullName,
          enrollmentCode: student.enrollmentCode,
        };
        return acc;
      },
      {}
    );
  }, [students]);

  const bookMap = useMemo(() => {
    return books.reduce<Record<string, string>>((acc, book) => {
      acc[book.id] = book.title;
      return acc;
    }, {});
  }, [books]);

  const matchingStudentIds = useMemo(() => {
    if (!debouncedSearch) return undefined;

    const term = debouncedSearch.toLowerCase();
    return students
      .filter(
        (student) =>
          student.fullName.toLowerCase().includes(term) ||
          student.enrollmentCode.toLowerCase().includes(term)
      )
      .map((student) => student.id);
  }, [debouncedSearch, students]);

  useEffect(() => {
    const filters: FilterCriteria<Loan> = {};

    if (statusFilter) {
      filters.status = statusFilter;
    }

    if (matchingStudentIds !== undefined) {
      filters.studentId = { in: matchingStudentIds };
    }

    startLoadingLoans({
      filters,
      sort: sort ? [sort] : undefined,
      page: currentPage,
      limit,
    });
  }, [matchingStudentIds, statusFilter, sort, currentPage, limit, startLoadingLoans]);

  const handleStatusChange = (status: LoanStatus | '') => {
    setStatusFilter(status);
    resetPage();
  };

  return {
    loans,
    studentMap,
    bookMap,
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
