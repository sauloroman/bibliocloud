import { useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onCloseModal, onOpenModal } from '../store/slices/ui.slice';

export const useConfirmDialog = <T>(confirmKey: string) => {
  const dispatch = useAppDispatch();
  const { activeModal, modalData } = useAppSelector((state) => state.ui);

  const [isConfirming, setIsConfirming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isOpen = activeModal === confirmKey;
  const target = isOpen ? (modalData as T | null) : null;

  const requestConfirm = useCallback(
    (item: T) => {
      setErrorMessage(null);
      dispatch(onOpenModal({ key: confirmKey, data: item }));
    },
    [dispatch, confirmKey]
  );

  const cancel = useCallback(() => {
    if (isConfirming) return;
    setErrorMessage(null);
    dispatch(onCloseModal());
  }, [dispatch, isConfirming]);

  const confirm = useCallback(
    async (onConfirmAction: (item: T) => Promise<void>) => {
      if (!target) return;

      setIsConfirming(true);
      setErrorMessage(null);

      try {
        await onConfirmAction(target);
        dispatch(onCloseModal());
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'No se pudo completar la acción.';
        setErrorMessage(message);
      } finally {
        setIsConfirming(false);
      }
    },
    [dispatch, target]
  );

  return {
    isOpen,
    target,
    isConfirming,
    errorMessage,
    requestConfirm,
    cancel,
    confirm,
  };
};
