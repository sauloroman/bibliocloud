import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearStudentsError } from '../store/slices/students.slice';
import { startGetStudentById, startGetStudents } from '../store/thunks/students.thunks';
import type { QueryPayload } from '../types/query.types';
import type { Student } from '../types/student.types';

export const useStudentsStore = () => {
  const dispatch = useAppDispatch();
  const { students, selectedStudent, total, page, limit, totalPages, isLoading, errorMessage } =
    useAppSelector((state) => state.students);

  const startLoadingStudents = useCallback(
    (query?: QueryPayload<Student>) => {
      return dispatch(startGetStudents(query));
    },
    [dispatch]
  );

  const startLoadingStudentById = useCallback(
    (id: string) => {
      return dispatch(startGetStudentById(id));
    },
    [dispatch]
  );

  const clearStudentsError = useCallback(() => {
    dispatch(onClearStudentsError());
  }, [dispatch]);

  return {
    students,
    selectedStudent,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    errorMessage,
    startLoadingStudents,
    startLoadingStudentById,
    clearStudentsError,
  };
};
