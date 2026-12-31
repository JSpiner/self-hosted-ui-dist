import type { ElementType, HTMLAttributes, Ref } from 'react';
import type { fontWeight, TypographyLevel } from '../../tokens/scale';
declare const colors: {
    readonly strong: 'var(--shu-color-label-strong)';
    readonly normal: 'var(--shu-color-label-normal)';
    readonly neutral: 'var(--shu-color-label-neutral)';
    readonly alternative: 'var(--shu-color-label-alternative)';
    readonly assistive: 'var(--shu-color-label-assistive)';
    readonly disable: 'var(--shu-color-label-disable)';
    readonly primary: 'var(--shu-color-primary-normal)';
    readonly positive: 'var(--shu-color-status-positive)';
    readonly cautionary: 'var(--shu-color-status-cautionary)';
    readonly negative: 'var(--shu-color-status-negative)';
    readonly inherit: 'inherit';
};
export type TextColor = keyof typeof colors;
export type TextWeight = keyof typeof fontWeight;
export interface TextProps extends HTMLAttributes<HTMLElement> {
    /** The element to render. Pick it for meaning (`h2`, `p`, `span`); `level` controls the look. */
    as?: ElementType;
    /** Type scale level: `t1` (largest) to `t7`, or an in-between `st*` step. */
    level?: TypographyLevel;
    weight?: TextWeight;
    color?: TextColor;
    /** Cut to one line with an ellipsis. */
    truncate?: boolean;
    /** Cut to this many lines with an ellipsis. */
    lineClamp?: number;
    ref?: Ref<HTMLElement>;
}
export declare function Text({ as: Component, level, weight, color, truncate, lineClamp, className, style, ...rest }: TextProps): import("react").JSX.Element;
export {};
