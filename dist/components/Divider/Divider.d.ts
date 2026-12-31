import type { HTMLAttributes } from 'react';
export interface DividerProps extends HTMLAttributes<HTMLElement> {
    orientation?: 'horizontal' | 'vertical';
    /** `line` is a hairline between items; `section` is a thick band between screen sections. */
    variant?: 'line' | 'section';
    /** Space kept clear at both ends, as any CSS length. */
    inset?: string;
}
export declare function Divider({ orientation, variant, inset, className, style, ...rest }: DividerProps): import("react").JSX.Element;
