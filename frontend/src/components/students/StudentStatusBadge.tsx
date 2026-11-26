import type { StudentStatus } from '../../types/student.types';

interface StudentStatusBadgeProps {
  status: StudentStatus;
}

export const StudentStatusBadge = ({ status }: StudentStatusBadgeProps) => {
  const isActive = status === 'active';

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
      }`}
    >
      {isActive ? 'Activo' : 'Suspendido'}
    </span>
  );
};
