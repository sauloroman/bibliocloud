import { Types } from 'mongoose';
import { LoanEntity } from '../../domain/entities/loan.entity';
import type { LoanSchemaType } from '../database/mongodb/models/loan.model';

type MongoLoanDoc = LoanSchemaType & {
  _id: { toString(): string };
};

export class LoanMapper {
  public static toEntity(doc: MongoLoanDoc): LoanEntity {
    return LoanEntity.fromObject({
      id: doc._id.toString(),
      studentId: doc.studentId.toString(),
      loanDate: doc.loanDate,
      dueDate: doc.dueDate,
      status: doc.status,
      items: doc.items.map((item) => ({
        bookId: item.bookId.toString(),
        returned: item.returned,
        returnDate: item.returnDate ?? null,
        conditionOnReturn: item.conditionOnReturn ?? null,
      })),
      notes: doc.notes ?? undefined,
    });
  }

  public static toPersistence(entity: LoanEntity): LoanSchemaType {
    return {
      studentId: new Types.ObjectId(entity.studentId),
      loanDate: entity.loanDate,
      dueDate: entity.dueDate,
      status: entity.status,
      items: entity.items.map((item) => ({
        bookId: new Types.ObjectId(item.bookId),
        returned: item.returned,
        returnDate: item.returnDate,
        conditionOnReturn: item.conditionOnReturn,
      })),
      notes: entity.notes,
    };
  }
}
