import { useState } from 'react';

export interface UseConfirmDeleteReturn<T> {
  // Estados
  openDeleteDialog: boolean;
  itemToDelete: T | null;
  isDeleting: boolean;
  
  // Funciones
  openDeleteConfirmation: (item: T) => void;
  closeDeleteDialog: () => void;
  confirmDelete: (deleteFunction: (item: T) => Promise<void>) => Promise<void>;
}

export function useConfirmDelete<T>(): UseConfirmDeleteReturn<T> {
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<T | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const openDeleteConfirmation = (item: T) => {
    setItemToDelete(item);
    setOpenDeleteDialog(true);
  };

  const closeDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setItemToDelete(null);
  };

  const confirmDelete = async (deleteFunction: (item: T) => Promise<void>) => {
    if (!itemToDelete) return;

    setIsDeleting(true);
    try {
      await deleteFunction(itemToDelete);
      closeDeleteDialog();
    } catch (error) {
      // El error se maneja en la función deleteFunction
      console.error('Error en confirmDelete:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    openDeleteDialog,
    itemToDelete,
    isDeleting,
    openDeleteConfirmation,
    closeDeleteDialog,
    confirmDelete
  };
}
