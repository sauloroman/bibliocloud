import type { Request, Response } from 'express';
import type { StudentService } from '../../application/services/student.service';
import type { Student } from '../../domain/interfaces/student.interface';
import { QueryValidator } from '../validators/query.validator';
import { ALLOWED_STUDENT_FIELDS, StudentValidator } from '../validators/student.validator';

export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  public createStudent = async (req: Request, res: Response): Promise<void> => {
    const dto = StudentValidator.validateCreate(req.body);
    const student = await this.studentService.create(dto);

    res.status(201).json(student);
  };

  public searchStudents = async (req: Request, res: Response): Promise<void> => {
    const options = QueryValidator.validateQueryParams<Student>(
      req.query as Record<string, unknown>,
      ALLOWED_STUDENT_FIELDS
    );
    const result = await this.studentService.search(options);

    res.status(200).json(result);
  };

  public getStudentById = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const student = await this.studentService.getById(id);

    res.status(200).json(student);
  };

  public updateStudent = async (req: Request, res: Response): Promise<void> => {
    const dto = StudentValidator.validateUpdate(req.params['id'], req.body);
    const student = await this.studentService.update(dto);

    res.status(200).json(student);
  };

  public deleteStudent = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const result = await this.studentService.deleteById(id);

    res.status(200).json(result);
  };
}
