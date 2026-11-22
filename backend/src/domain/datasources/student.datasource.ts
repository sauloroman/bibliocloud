import { StudentEntity } from '../entities/student.entity';
import type { Student } from '../interfaces/student.interface';
import { BaseDatasource } from './base.datasource';

export abstract class StudentDatasource extends BaseDatasource<StudentEntity, Student> { }
