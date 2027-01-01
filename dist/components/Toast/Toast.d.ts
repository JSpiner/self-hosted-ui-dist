import { type ReactNode } from 'react';
export type ToastType = 'default' | 'success' | 'error';
export interface ToastOptions {
    title: ReactNode;
    description?: ReactNode;
    type?: ToastType;
    /** Milliseconds before it closes by itself. Defaults to the provider's `duration`. */
    duration?: number;
    /** One short action, such as undo. Pressing it closes the toast. */
    action?: {
        label: string;
        onClick: () => void;
    };
}
export interface ToastProviderProps {
    /** Default time on screen, in milliseconds. */
    duration?: number;
    /** How many toasts can show at once. Older ones wait. */
    limit?: number;
    children?: ReactNode;
}
/** Put this once near the root of the app. `useToast` works anywhere below it. */
export declare function ToastProvider({ duration, limit, children }: ToastProviderProps): import("react").JSX.Element;
/**
 * Shows brief, non-blocking feedback after an action.
 *
 * @example
 * const toast = useToast();
 * toast.show('저장했어요');
 * toast.show({ title: '저장하지 못했어요', description: '잠시 후 다시 시도해 주세요', type: 'error' });
 */
export declare function useToast(): {
    /** Returns the toast id, which `close` accepts. */
    show(input: ReactNode | ToastOptions): string;
    close: (id?: string) => void;
};
