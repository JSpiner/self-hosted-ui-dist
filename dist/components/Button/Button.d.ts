import type { ComponentPropsWithRef, ReactNode } from 'react';
export type ButtonVariant = 'fill' | 'weak';
export type ButtonColor = 'primary' | 'neutral' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export interface ButtonProps extends ComponentPropsWithRef<'button'> {
    /** `fill` is the solid, high-emphasis style; `weak` is a tinted, lower-emphasis one. */
    variant?: ButtonVariant;
    color?: ButtonColor;
    size?: ButtonSize;
    /** Stretch to the width of the container. */
    fullWidth?: boolean;
    /** Shows a spinner and blocks clicks, while keeping the button's width and focus. */
    loading?: boolean;
    leading?: ReactNode;
    trailing?: ReactNode;
}
export declare function Button({ variant, color, size, fullWidth, loading, leading, trailing, className, children, type, disabled, onClick, ...rest }: ButtonProps): import("react").JSX.Element;
