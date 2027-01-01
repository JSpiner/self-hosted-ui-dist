import type { HTMLAttributes } from 'react';
import type { ChromaticFamily } from '../../tokens/palette';
export type BadgeColor = ChromaticFamily | 'grey';
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    /** `weak` is a tinted background; `fill` is solid and should be used sparingly. */
    variant?: 'weak' | 'fill';
    color?: BadgeColor;
    size?: 'sm' | 'md' | 'lg';
    /** Shows a coloured dot and the word, with no chip behind them. Use it when a whole column carries a state. */
    dot?: boolean;
}
/** A short status or category label. Not interactive. */
export declare function Badge({ variant, color, size, dot, className, style, ...rest }: BadgeProps): import("react").JSX.Element;
