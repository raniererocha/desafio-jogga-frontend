import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function RedirectToWhatsappDialog({isOpen = false, onClose, onConfirm}: {isOpen: boolean, onClose: VoidFunction, onConfirm: VoidFunction}) {
  return (
    <AlertDialog open={isOpen}>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Deseja abrir a conversa no WhatsApp?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Ao confirmar, você será redirecionado para o WhatsApp e o status do
            lead mudará automaticamente para "Em Conversa".
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Não</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Sim</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
