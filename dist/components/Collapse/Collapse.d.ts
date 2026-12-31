import type { HTMLAttributes } from 'react';
export interface CollapseProps extends HTMLAttributes<HTMLDivElement> {
    open: boolean;
}
/**
 * Expands and collapses its content with a height animation. Closed content is hidden
 * from keyboard and screen readers. Pair it with a button that has `aria-expanded`.
 */
export declare function Collapse({ open, className, children, ...rest }: CollapseProps): import("react").JSX.Element;
