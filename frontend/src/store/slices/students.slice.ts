import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PaginatedResult } from '../../types/query.types';
import type { Student } from '../../types/student.types';

export interface StudentsState {
  students: Student[];
  selectedStudent: Student | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  errorMessage: string | null;
}

const initialState: StudentsState = {
  students: [],
  selectedStudent: null,
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 0,
  isLoading: false,
  errorMessage: null,
};

export const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    onStartLoadingStudents: (state) => {
      state.isLoading = true;
      state.errorMessage = null;
    },
    onSetStudents: (state, { payload }: PayloadAction<PaginatedResult<Student>>) => {
      state.students = payload.data;
      state.total = payload.total;
      state.page = payload.page;
      state.limit = payload.limit;
      state.totalPages = payload.totalPages;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onSetSelectedStudent: (state, { payload }: PayloadAction<Student | null>) => {
      state.selectedStudent = payload;
      state.isLoading = false;
      state.errorMessage = null;
    },
    onSetStudentsError: (state, { payload }: PayloadAction<string>) => {
      state.isLoading = false;
      state.errorMessage = payload;
    },
    onClearStudentsError: (state) => {
      state.errorMessage = null;
    },
  },
});

export const {
  onStartLoadingStudents,
  onSetStudents,
  onSetSelectedStudent,
  onSetStudentsError,
  onClearStudentsError,
} = studentsSlice.actions;
