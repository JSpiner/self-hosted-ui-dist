import type { ReactNode } from 'react';
export interface AlertDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: ReactNode;
    description?: ReactNode;
    confirmLabel?: string;
    /** Called when the confirm button is pressed. The dialog then closes. */
    onConfirm?: () => void;
}
export interface ConfirmDialogProps extends AlertDialogProps {
    cancelLabel?: string;
    onCancel?: () => void;
    /** `danger` colours the confirm button for destructive actions such as delete. */
    tone?: 'primary' | 'danger';
}
/** Tells the user something they must acknowledge. One button. */
export declare function AlertDialog(props: AlertDialogProps): import("react").JSX.Element;
/**
 * Asks the user to confirm or cancel before something happens. It cannot be
 * dismissed by clicking outside, so the user always makes an explicit choice.
 */
export declare function ConfirmDialog({ cancelLabel, ...rest }: ConfirmDialogProps): import("react").JSX.Element;
