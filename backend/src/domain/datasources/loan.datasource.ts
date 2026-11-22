import { LoanEntity } from '../entities/loan.entity';
import type { Loan } from '../interfaces/loan.interface';
import { BaseDatasource } from './base.datasource';

export abstract class LoanDatasource extends BaseDatasource<LoanEntity, Loan> { }