import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/Components/ui/alert-dialog';
import { ReactNode } from 'react';

interface AlertTokenProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: ReactNode;
  tokenCost: number;
  tokensAvailable: number;
  loading?: boolean;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  disabled?: boolean;
}

export function AlertToken({
  open,
  onOpenChange,
  title,
  description,
  tokenCost,
  tokensAvailable,
  loading = false,
  onConfirm,
  confirmText = 'Continuar',
  cancelText = 'Cancelar',
  disabled = false,
}: AlertTokenProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>
            {description}
            <br />
            Esta acción cuesta <b>{tokenCost} tokens</b>.<br />
            {tokensAvailable < tokenCost && (
              <div className="text-red-500 mt-2">No tienes suficientes tokens. <br />Compra más tokens para continuar.</div>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelText}</AlertDialogCancel>
          <AlertDialogAction
            disabled={tokensAvailable < tokenCost || loading || disabled}
            onClick={onConfirm}
          >
            {loading ? 'Procesando...' : confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
