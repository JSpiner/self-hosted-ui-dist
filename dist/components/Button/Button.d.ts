import type { ComponentPropsWithRef, ReactNode } from 'react';
export type ButtonVariant = 'fill' | 'weak' | 'outline';
export type ButtonColor = 'primary' | 'neutral' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export interface ButtonProps extends ComponentPropsWithRef<'button'> {
    /** `fill` is the one main action; `outline` is the second action beside it; `weak` is a tinted button for several low-key actions in a row. */
    variant?: ButtonVariant;
    /** `danger` is for actions that cannot be undone. */
    color?: ButtonColor;
    /** `md` (32px) is the desktop default, `sm` (28px) goes inside rows, `lg` (44px) is for touch screens, `xl` (52px) for the mobile bottom action. */
    size?: ButtonSize;
    /** Stretch to the width of the container. */
    fullWidth?: boolean;
    /** Shows a spinner and blocks clicks, while keeping the button's width and focus. */
    loading?: boolean;
    leading?: ReactNode;
    trailing?: ReactNode;
}
export declare function Button({ variant, color, size, fullWidth, loading, leading, trailing, className, children, type, disabled, onClick, ...rest }: ButtonProps): import("react").JSX.Element;
