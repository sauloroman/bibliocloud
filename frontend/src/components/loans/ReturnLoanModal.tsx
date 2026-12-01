import type { Loan, ReturnLoanItemsPayload } from '../../types/loan.types';
import { Modal } from '../common/Modal';
import { ReturnLoanForm } from './ReturnLoanForm';

interface ReturnLoanModalProps {
  isOpen: boolean;
  loan: Loan | null;
  studentMap: Record<string, { fullName: string; enrollmentCode: string }>;
  bookMap: Record<string, string>;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (payload: ReturnLoanItemsPayload) => Promise<void>;
}

export const ReturnLoanModal = ({
  isOpen,
  loan,
  studentMap,
  bookMap,
  isSaving,
  onClose,
  onSubmit,
}: ReturnLoanModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title="Registrar devolución"
      description="Marca los ejemplares recibidos (devolución parcial o total) e indica su condición."
      onClose={onClose}
      maxWidthClass="max-w-xl"
    >
      {isOpen && loan && (
        <ReturnLoanForm
          key={loan.id}
          loan={loan}
          studentMap={studentMap}
          bookMap={bookMap}
          isSaving={isSaving}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
};
