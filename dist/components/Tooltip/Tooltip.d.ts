import type { ReactElement, ReactNode } from 'react';
export interface TooltipProps {
    /** Short plain text. A tooltip is not reachable on touch, so never put essential content here. */
    content: ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
    /** Milliseconds of hover before it opens. */
    delay?: number;
    /** The element the tooltip describes. It must accept a ref and DOM props. */
    children: ReactElement<Record<string, unknown>>;
}
/** A hint shown on hover and keyboard focus. */
export declare function Tooltip({ content, side, delay, children }: TooltipProps): import("react").JSX.Element;
/** Optional: wrap a toolbar so its tooltips share one delay and switch instantly between neighbours. */
export declare const TooltipProvider: import("react").FC<import("@base-ui/react").TooltipProviderProps>;
