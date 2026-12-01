import { Plus } from 'lucide-react';
import { useMemo } from 'react';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { DataTable } from '../components/common/DataTable';
import { PageHeader } from '../components/common/PageHeader';
import { Pagination } from '../components/common/Pagination';
import { SearchBar } from '../components/common/SearchBar';
import { StudentFormModal } from '../components/students/StudentFormModal';
import { getStudentColumns } from '../components/students/studentColumns';
import { useStudentsPage } from '../hooks/useStudentsPage';
import type { StudentStatus } from '../types/student.types';

export const StudentsPage = () => {
  const {
    students,
    total,
    page,
    totalPages,
    isLoading,
    isSaving,
    errorMessage,
    searchTerm,
    statusFilter,
    sort,
    formModal,
    deleteDialog,
    setPage,
    handleSearchChange,
    handleStatusChange,
    handleToggleSort,
    handleSaveStudent,
    handleConfirmDelete,
  } = useStudentsPage();

  const columns = useMemo(
    () =>
      getStudentColumns({
        onEdit: formModal.open,
        onDelete: deleteDialog.requestConfirm,
      }),
    [formModal.open, deleteDialog.requestConfirm]
  );

  return (
    <section>
      <PageHeader
        title="Padrón de Alumnos"
        description="Consulta alumnos por matrícula o nombre y gestiona el estado de su cuenta."
        totalLabel={`${total} alumnos`}
        actions={
          <button
            type="button"
            onClick={() => formModal.open()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Nuevo alumno
          </button>
        }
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
        columns={columns}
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

      <StudentFormModal
        isOpen={formModal.isOpen}
        student={formModal.selectedItem}
        isSaving={isSaving}
        onClose={formModal.close}
        onSubmit={handleSaveStudent}
      />

      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Eliminar alumno"
        message={`¿Seguro que deseas eliminar a "${deleteDialog.target?.fullName ?? ''}" (${deleteDialog.target?.enrollmentCode ?? ''})?`}
        isLoading={deleteDialog.isConfirming}
        errorMessage={deleteDialog.errorMessage}
        onConfirm={handleConfirmDelete}
        onCancel={deleteDialog.cancel}
      />
    </section>
  );
};
