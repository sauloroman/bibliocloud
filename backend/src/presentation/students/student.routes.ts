import { Router } from 'express';
import { StudentService } from '../../application/services/student.service';
import { CreateStudentUseCase } from '../../application/use-cases/students/create-student.use-case';
import { DeleteStudentUseCase } from '../../application/use-cases/students/delete-student.use-case';
import { GetStudentByIdUseCase } from '../../application/use-cases/students/get-student-by-id.use-case';
import { SearchStudentsUseCase } from '../../application/use-cases/students/search-students.use-case';
import { UpdateStudentUseCase } from '../../application/use-cases/students/update-student.use-case';
import { MongoLoanDatasource } from '../../infrastructure/datasources/mongo-loan.datasource';
import { MongoStudentDatasource } from '../../infrastructure/datasources/mongo-student.datasource';
import { LoanRepositoryImpl } from '../../infrastructure/repositories/loan.repository.impl';
import { StudentRepositoryImpl } from '../../infrastructure/repositories/student.repository.impl';
import { StudentController } from './student.controller';

export class StudentRoutes {
  public static get routes(): Router {
    const router = Router();

    const studentRepository = new StudentRepositoryImpl(new MongoStudentDatasource());
    const loanRepository = new LoanRepositoryImpl(new MongoLoanDatasource());

    const studentService = new StudentService({
      createStudent: new CreateStudentUseCase(studentRepository),
      searchStudents: new SearchStudentsUseCase(studentRepository),
      getStudentById: new GetStudentByIdUseCase(studentRepository),
      updateStudent: new UpdateStudentUseCase(studentRepository),
      deleteStudent: new DeleteStudentUseCase(studentRepository, loanRepository),
    });

    const controller = new StudentController(studentService);

    router.get('/', controller.searchStudents);
    router.get('/:id', controller.getStudentById);
    router.post('/', controller.createStudent);
    router.patch('/:id', controller.updateStudent);
    router.delete('/:id', controller.deleteStudent);

    return router;
  }
}
