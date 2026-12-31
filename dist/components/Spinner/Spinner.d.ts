import type { HTMLAttributes } from 'react';
declare const sizes: {
    readonly sm: '1rem';
    readonly md: '1.5rem';
    readonly lg: '2rem';
};
export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    size?: keyof typeof sizes;
    /** Announced to screen readers. Pass `null` when nearby text already says what is loading. */
    label?: string | null;
}
/** An indeterminate loading indicator. It takes the current text colour. */
export declare function Spinner({ size, label, className, style, ...rest }: SpinnerProps): import("react").JSX.Element;
export {};
