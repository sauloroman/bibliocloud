import { LoanEntity } from '../entities/loan.entity';
import type { Loan } from '../interfaces/loan.interface';
import { BaseRepository } from './base.repository';

export abstract class LoanRepository extends BaseRepository<LoanEntity, Loan> { }