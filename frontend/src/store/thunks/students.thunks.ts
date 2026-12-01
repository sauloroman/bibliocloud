import { HttpClientAdapter } from '../../api/httpClient.adapter';
import { studentService } from '../../services/student.service';
import type { QueryPayload } from '../../types/query.types';
import type {
  CreateStudentPayload,
  Student,
  UpdateStudentPayload,
} from '../../types/student.types';
import {
  onAddStudent,
  onDeleteStudent,
  onSetSelectedStudent,
  onSetStudents,
  onSetStudentsError,
  onStartLoadingStudents,
  onStartSavingStudent,
  onStopSavingStudent,
  onUpdateStudent,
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

export const startCreateStudent = (payload: CreateStudentPayload) => {
  return async (dispatch: AppDispatch): Promise<Student> => {
    dispatch(onStartSavingStudent());
    try {
      const created = await studentService.create(payload);
      dispatch(onAddStudent(created));
      return created;
    } catch (error) {
      dispatch(onStopSavingStudent());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startUpdateStudent = (id: string, payload: UpdateStudentPayload) => {
  return async (dispatch: AppDispatch): Promise<Student> => {
    dispatch(onStartSavingStudent());
    try {
      const updated = await studentService.update(id, payload);
      dispatch(onUpdateStudent(updated));
      return updated;
    } catch (error) {
      dispatch(onStopSavingStudent());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};

export const startDeleteStudent = (id: string) => {
  return async (dispatch: AppDispatch): Promise<void> => {
    dispatch(onStartSavingStudent());
    try {
      await studentService.deleteById(id);
      dispatch(onDeleteStudent(id));
    } catch (error) {
      dispatch(onStopSavingStudent());
      throw new Error(HttpClientAdapter.getErrorMessage(error), { cause: error });
    }
  };
};
