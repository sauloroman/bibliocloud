import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onClearStudentsError } from '../store/slices/students.slice';
import {
  startCreateStudent,
  startDeleteStudent,
  startGetStudentById,
  startGetStudents,
  startUpdateStudent,
} from '../store/thunks/students.thunks';
import type { QueryPayload } from '../types/query.types';
import type {
  CreateStudentPayload,
  Student,
  UpdateStudentPayload,
} from '../types/student.types';

export const useStudentsStore = () => {
  const dispatch = useAppDispatch();
  const {
    students,
    selectedStudent,
    total,
    page,
    limit,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
  } = useAppSelector((state) => state.students);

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

  const startSavingStudent = useCallback(
    (payload: CreateStudentPayload) => {
      return dispatch(startCreateStudent(payload));
    },
    [dispatch]
  );

  const startEditingStudent = useCallback(
    (id: string, payload: UpdateStudentPayload) => {
      return dispatch(startUpdateStudent(id, payload));
    },
    [dispatch]
  );

  const startRemovingStudent = useCallback(
    (id: string) => {
      return dispatch(startDeleteStudent(id));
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
    isSaving,
    errorMessage,
    startLoadingStudents,
    startLoadingStudentById,
    startSavingStudent,
    startEditingStudent,
    startRemovingStudent,
    clearStudentsError,
  };
};
