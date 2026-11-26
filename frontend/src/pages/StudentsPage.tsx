import { DataTable, type TableColumn } from '../components/common/DataTable';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { StudentStatusBadge } from '../components/students/StudentStatusBadge';
import { useStudentsPage } from '../hooks/useStudentsPage';
import type { Student, StudentStatus } from '../types/student.types';

const STUDENT_COLUMNS: TableColumn<Student>[] = [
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
];

export const StudentsPage = () => {
  const {
    students,
    total,
    page,
    totalPages,
    isLoading,
    errorMessage,
    searchTerm,
    statusFilter,
    sort,
    setPage,
    handleSearchChange,
    handleStatusChange,
    handleToggleSort,
  } = useStudentsPage();

  return (
    <section>
      <PageHeader
        title="Padrón de Alumnos"
        description="Consulta alumnos por matrícula o nombre y verifica el estado de su cuenta."
        totalLabel={`${total} alumnos`}
      />

      <SearchBar
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Buscar por nombre o matrícula..."
      >
        <select
          value={statusFilter}
          onChange={(e) => handleStatusChange(e.target.value as StudentStatus | '')}
          aria-label="Filtrar por estado"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          <option value="active">Activos</option>
          <option value="suspended">Suspendidos</option>
        </select>
      </SearchBar>

      <DataTable
        columns={STUDENT_COLUMNS}
        data={students}
        rowKey={(student) => student.id}
        isLoading={isLoading}
        errorMessage={errorMessage}
        emptyMessage="No se encontraron alumnos."
        sort={sort}
        onSortChange={handleToggleSort}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        total={total}
        onPageChange={setPage}
      />
    </section>
  );
};
