import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { onCloseModal, onOpenModal } from '../store/slices/ui.slice';

export const useModal = <T = undefined>(modalKey: string) => {
  const dispatch = useAppDispatch();
  const { activeModal, modalData } = useAppSelector((state) => state.ui);

  const isOpen = activeModal === modalKey;
  const selectedItem = isOpen ? (modalData as T | null) : null;

  const open = useCallback(
    (item?: T) => {
      dispatch(onOpenModal({ key: modalKey, data: item ?? null }));
    },
    [dispatch, modalKey]
  );

  const close = useCallback(() => {
    dispatch(onCloseModal());
  }, [dispatch]);

  return {
    isOpen,
    selectedItem,
    open,
    close,
  };
};
