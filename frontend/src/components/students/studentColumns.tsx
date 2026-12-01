import type { Student } from '../../types/student.types';
import type { TableColumn } from '../common/DataTable';
import { StudentStatusBadge } from './StudentStatusBadge';
import { StudentTableActions } from './StudentTableActions';

interface GetStudentColumnsOptions {
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export const getStudentColumns = ({
  onEdit,
  onDelete,
}: GetStudentColumnsOptions): TableColumn<Student>[] => [
  {
    key: 'enrollmentCode',
    label: 'Matrícula',
    sortField: 'enrollmentCode',
    render: (student) => (
      <span className="font-mono text-xs font-semibold text-slate-900">
        {student.enrollmentCode}
      </span>
    ),
  },
  {
    key: 'fullName',
    label: 'Alumno',
    sortField: 'fullName',
    render: (student) => <span className="font-medium text-slate-900">{student.fullName}</span>,
  },
  {
    key: 'email',
    label: 'Correo',
    render: (student) => <span className="text-slate-500">{student.email}</span>,
  },
  {
    key: 'program',
    label: 'Carrera',
    sortField: 'program',
    render: (student) => student.program,
  },
  {
    key: 'term',
    label: 'Grado',
    render: (student) => student.term,
  },
  {
    key: 'status',
    label: 'Estado',
    sortField: 'status',
    render: (student) => <StudentStatusBadge status={student.status} />,
  },
  {
    key: 'actions',
    label: 'Acciones',
    className: 'text-right',
    render: (student) => (
      <StudentTableActions student={student} onEdit={onEdit} onDelete={onDelete} />
    ),
  },
];
