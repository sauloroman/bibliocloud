import { StudentEntity } from '../../domain/entities/student.entity';
import type { Student } from '../../domain/interfaces/student.interface';

type MongoStudentDoc = Omit<Student, 'id'> & {
  _id: { toString(): string };
};

export class StudentMapper {
  public static toEntity(doc: MongoStudentDoc): StudentEntity {
    return StudentEntity.fromObject({
      id: doc._id.toString(),
      enrollmentCode: doc.enrollmentCode,
      fullName: doc.fullName,
      email: doc.email,
      phone: doc.phone ?? undefined,
      program: doc.program,
      term: doc.term,
      status: doc.status,
      registeredAt: doc.registeredAt,
    });
  }

  public static toPersistence(entity: StudentEntity): Omit<Student, 'id'> {
    return {
      enrollmentCode: entity.enrollmentCode,
      fullName: entity.fullName,
      email: entity.email,
      phone: entity.phone,
      program: entity.program,
      term: entity.term,
      status: entity.status,
      registeredAt: entity.registeredAt,
    };
  }
}
