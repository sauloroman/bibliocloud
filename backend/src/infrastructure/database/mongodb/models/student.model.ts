import { model, Schema } from 'mongoose';
import type { Student } from '../../../../domain/interfaces/student.interface';

const studentSchema = new Schema<Omit<Student, 'id'>>(
  {
    enrollmentCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: false,
      trim: true,
    },
    program: {
      type: String,
      required: true,
      trim: true,
    },
    term: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['active', 'suspended'],
      default: 'active',
      required: true,
    },
    registeredAt: {
      type: Date,
      default: () => new Date(),
    },
  },
  {
    collection: 'students',
    versionKey: false,
  }
);

export const StudentModel = model('Student', studentSchema);
