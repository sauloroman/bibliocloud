import { Router } from 'express';
import { AuthorRoutes } from './authors/author.routes';
import { BookRoutes } from './books/book.routes';
import { LoanRoutes } from './loans/loan.routes';
import { StudentRoutes } from './students/student.routes';

export class AppRoutes {
  public static get routes(): Router {
    const router = Router();

    router.get('/api/health', (_req, res) => {
      res.status(200).json({ status: 'ok', service: 'bibliocloud-backend' });
    });

    router.use('/api/authors', AuthorRoutes.routes);
    router.use('/api/books', BookRoutes.routes);
    router.use('/api/students', StudentRoutes.routes);
    router.use('/api/loans', LoanRoutes.routes);

    return router;
  }
}
