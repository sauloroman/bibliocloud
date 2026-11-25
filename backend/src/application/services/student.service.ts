import type { StudentEntity } from '../../domain/entities/student.entity';
import type { PaginatedResult, QueryOptions } from '../../domain/interfaces/query.interface';
import type { Student } from '../../domain/interfaces/student.interface';
import type { CreateStudentDto, UpdateStudentDto } from '../dtos/student.dto';
import type { CreateStudentUseCase } from '../use-cases/students/create-student.use-case';
import type { DeleteStudentUseCase } from '../use-cases/students/delete-student.use-case';
import type { GetStudentByIdUseCase } from '../use-cases/students/get-student-by-id.use-case';
import type { SearchStudentsUseCase } from '../use-cases/students/search-students.use-case';
import type { UpdateStudentUseCase } from '../use-cases/students/update-student.use-case';

export interface StudentServiceDependencies {
  createStudent: CreateStudentUseCase;
  searchStudents: SearchStudentsUseCase;
  getStudentById: GetStudentByIdUseCase;
  updateStudent: UpdateStudentUseCase;
  deleteStudent: DeleteStudentUseCase;
}

export class StudentService {
  private readonly createStudentUseCase: CreateStudentUseCase;
  private readonly searchStudentsUseCase: SearchStudentsUseCase;
  private readonly getStudentByIdUseCase: GetStudentByIdUseCase;
  private readonly updateStudentUseCase: UpdateStudentUseCase;
  private readonly deleteStudentUseCase: DeleteStudentUseCase;

  constructor(deps: StudentServiceDependencies) {
    this.createStudentUseCase = deps.createStudent;
    this.searchStudentsUseCase = deps.searchStudents;
    this.getStudentByIdUseCase = deps.getStudentById;
    this.updateStudentUseCase = deps.updateStudent;
    this.deleteStudentUseCase = deps.deleteStudent;
  }

  public create(dto: CreateStudentDto): Promise<StudentEntity> {
    return this.createStudentUseCase.execute(dto);
  }

  public search<K extends keyof Student = keyof Student>(
    options?: QueryOptions<Student, K>
  ): Promise<PaginatedResult<Pick<Student, K>>> {
    return this.searchStudentsUseCase.execute(options);
  }

  public getById(id: string): Promise<StudentEntity> {
    return this.getStudentByIdUseCase.execute(id);
  }

  public update(dto: UpdateStudentDto): Promise<StudentEntity> {
    return this.updateStudentUseCase.execute(dto);
  }

  public deleteById(id: string): Promise<{ deleted: true; id: string }> {
    return this.deleteStudentUseCase.execute(id);
  }
}
