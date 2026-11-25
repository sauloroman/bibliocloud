import { model, Schema, type Types } from 'mongoose';
import type { Loan, LoanItem } from '../../../../domain/interfaces/loan.interface';

export type LoanItemSchemaType = Omit<LoanItem, 'bookId'> & {
  bookId: Types.ObjectId;
};

export type LoanSchemaType = Omit<Loan, 'id' | 'studentId' | 'items'> & {
  studentId: Types.ObjectId;
  items: LoanItemSchemaType[];
};

const loanItemSchema = new Schema<LoanItemSchemaType>(
  {
    bookId: {
      type: Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
    },
    returned: {
      type: Boolean,
      required: true,
      default: false,
    },
    returnDate: {
      type: Date,
      default: null,
    },
    conditionOnReturn: {
      type: String,
      enum: ['good', 'damaged'],
      default: null,
    },
  },
  { _id: false }
);

const loanSchema = new Schema<LoanSchemaType>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    loanDate: {
      type: Date,
      required: true,
      default: () => new Date(),
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'partial', 'returned', 'overdue'],
      required: true,
      default: 'active',
    },
    items: {
      type: [loanItemSchema],
      required: true,
    },
    notes: {
      type: String,
      required: false,
      trim: true,
    },
  },
  {
    collection: 'loans',
    versionKey: false,
  }
);

export const LoanModel = model('Loan', loanSchema);
