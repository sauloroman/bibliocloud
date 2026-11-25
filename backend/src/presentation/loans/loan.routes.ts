import { Router } from 'express';
import { LoanService } from '../../application/services/loan.service';
import { CreateLoanUseCase } from '../../application/use-cases/loans/create-loan.use-case';
import { DeleteLoanUseCase } from '../../application/use-cases/loans/delete-loan.use-case';
import { GetLoanByIdUseCase } from '../../application/use-cases/loans/get-loan-by-id.use-case';
import { MarkOverdueLoansUseCase } from '../../application/use-cases/loans/mark-overdue-loans.use-case';
import { ReturnLoanItemsUseCase } from '../../application/use-cases/loans/return-loan-items.use-case';
import { SearchLoansUseCase } from '../../application/use-cases/loans/search-loans.use-case';
import { UpdateLoanUseCase } from '../../application/use-cases/loans/update-loan.use-case';
import { MongoBookDatasource } from '../../infrastructure/datasources/mongo-book.datasource';
import { MongoLoanDatasource } from '../../infrastructure/datasources/mongo-loan.datasource';
import { MongoStudentDatasource } from '../../infrastructure/datasources/mongo-student.datasource';
import { BookRepositoryImpl } from '../../infrastructure/repositories/book.repository.impl';
import { LoanRepositoryImpl } from '../../infrastructure/repositories/loan.repository.impl';
import { StudentRepositoryImpl } from '../../infrastructure/repositories/student.repository.impl';
import { LoanController } from './loan.controller';

export class LoanRoutes {
  public static get routes(): Router {
    const router = Router();

    const loanRepository = new LoanRepositoryImpl(new MongoLoanDatasource());
    const studentRepository = new StudentRepositoryImpl(new MongoStudentDatasource());
    const bookRepository = new BookRepositoryImpl(new MongoBookDatasource());

    const loanService = new LoanService({
      createLoan: new CreateLoanUseCase(loanRepository, studentRepository, bookRepository),
      returnLoanItems: new ReturnLoanItemsUseCase(loanRepository, bookRepository),
      searchLoans: new SearchLoansUseCase(loanRepository),
      getLoanById: new GetLoanByIdUseCase(loanRepository),
      updateLoan: new UpdateLoanUseCase(loanRepository),
      markOverdueLoans: new MarkOverdueLoansUseCase(loanRepository),
      deleteLoan: new DeleteLoanUseCase(loanRepository),
    });

    const controller = new LoanController(loanService);

    router.get('/', controller.searchLoans);
    router.post('/mark-overdue', controller.markOverdue);
    router.get('/:id', controller.getLoanById);
    router.post('/', controller.createLoan);
    router.patch('/:id/return', controller.returnLoanItems);
    router.patch('/:id', controller.updateLoan);
    router.delete('/:id', controller.deleteLoan);

    return router;
  }
}
