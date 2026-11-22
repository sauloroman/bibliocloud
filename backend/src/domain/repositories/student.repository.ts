import { StudentEntity } from '../entities/student.entity';
import type { Student } from '../interfaces/student.interface';
import { BaseRepository } from './base.repository';

export abstract class StudentRepository extends BaseRepository<StudentEntity, Student> { }
