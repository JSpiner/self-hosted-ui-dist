import type { HTMLAttributes } from 'react';
type Length = number | string;
export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
    /** `text` sizes itself to the surrounding font; `rect` and `circle` take explicit sizes. */
    variant?: 'text' | 'rect' | 'circle';
    /** Number is px. */
    width?: Length;
    height?: Length;
    radius?: Length;
}
/** A placeholder shaped like the content that is loading. Hidden from screen readers. */
export declare function Skeleton({ variant, width, height, radius, className, style, ...rest }: SkeletonProps): import("react").JSX.Element;
export {};
