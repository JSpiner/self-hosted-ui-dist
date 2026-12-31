import { Dialog } from '@base-ui/react/dialog';
import type { ReactNode } from 'react';
export interface ModalContentProps {
    /** Names the dialog for assistive technology. Always required. */
    title: ReactNode;
    description?: ReactNode;
    size?: 'sm' | 'md' | 'lg';
    /** Actions, right-aligned under the body. Usually `Modal.Close` rendered as buttons. */
    footer?: ReactNode;
    /** Hide the corner close button. Escape and outside click still close the modal. */
    hideClose?: boolean;
    closeLabel?: string;
    className?: string;
    children?: ReactNode;
}
declare function ModalContent({ title, description, size, footer, hideClose, closeLabel, className, children, }: ModalContentProps): import("react").JSX.Element;
/**
 * A centred dialog for a task that needs the user's full attention.
 *
 * `Root` holds the open state (`open` / `onOpenChange`, or `defaultOpen`).
 * `Trigger` and `Close` render a `<button>`; pass `render={<Button />}` to use a styled one.
 */
export declare const Modal: {
    Root: <Payload>(props: Dialog.Root.Props<Payload>) => React.JSX.Element;
    Trigger: Dialog.Trigger;
    Close: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").DialogCloseProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
    Content: typeof ModalContent;
};
export {};
