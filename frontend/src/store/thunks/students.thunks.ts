import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { studentService } from '../../services/student.service';
import type { QueryPayload } from '../../types/query.types';
import type { Student } from '../../types/student.types';
import {
  onSetSelectedStudent,
  onSetStudents,
  onSetStudentsError,
  onStartLoadingStudents,
} from '../slices/students.slice';
import type { AppDispatch } from '../store';

export const startGetStudents = (query: QueryPayload<Student> = {}) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingStudents());
    try {
      const data = await studentService.getAll(query);
      dispatch(onSetStudents(data));
    } catch (error) {
      dispatch(onSetStudentsError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};

export const startGetStudentById = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartLoadingStudents());
    try {
      const student = await studentService.getById(id);
      dispatch(onSetSelectedStudent(student));
    } catch (error) {
      dispatch(onSetStudentsError(HttpClientAdapter.getErrorMessage(error)));
    }
  };
};
