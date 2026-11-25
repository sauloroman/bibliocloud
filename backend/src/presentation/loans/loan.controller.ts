import type { Request, Response } from 'express';
import type { LoanService } from '../../application/services/loan.service';
import type { Loan } from '../../domain/interfaces/loan.interface';
import { ALLOWED_LOAN_FIELDS, LoanValidator } from '../validators/loan.validator';
import { QueryValidator } from '../validators/query.validator';

export class LoanController {
  constructor(private readonly loanService: LoanService) {}

  public createLoan = async (req: Request, res: Response): Promise<void> => {
    const dto = LoanValidator.validateCreate(req.body);
    const loan = await this.loanService.create(dto);

    res.status(201).json(loan);
  };

  public returnLoanItems = async (req: Request, res: Response): Promise<void> => {
    const dto = LoanValidator.validateReturn(req.params['id'], req.body);
    const loan = await this.loanService.returnItems(dto);

    res.status(200).json(loan);
  };

  public searchLoans = async (req: Request, res: Response): Promise<void> => {
    const options = QueryValidator.validateQueryParams<Loan>(
      req.query as Record<string, unknown>,
      ALLOWED_LOAN_FIELDS
    );
    const result = await this.loanService.search(options);

    res.status(200).json(result);
  };

  public getLoanById = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const loan = await this.loanService.getById(id);

    res.status(200).json(loan);
  };

  public updateLoan = async (req: Request, res: Response): Promise<void> => {
    const dto = LoanValidator.validateUpdate(req.params['id'], req.body);
    const loan = await this.loanService.update(dto);

    res.status(200).json(loan);
  };

  public markOverdue = async (_req: Request, res: Response): Promise<void> => {
    const result = await this.loanService.markOverdue();

    res.status(200).json(result);
  };

  public deleteLoan = async (req: Request, res: Response): Promise<void> => {
    const id = QueryValidator.validateId(req.params['id']);
    const result = await this.loanService.deleteById(id);

    res.status(200).json(result);
  };
}
