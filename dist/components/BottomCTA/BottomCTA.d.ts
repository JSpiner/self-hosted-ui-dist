import type { HTMLAttributes } from 'react';
export interface BottomCTAProps extends HTMLAttributes<HTMLDivElement> {
    /** Pin to the bottom of the viewport. A spacer keeps page content from hiding behind it. */
    fixed?: boolean;
}
/**
 * The main action of a screen, at the bottom edge. Put one `Button size="xl"` in it,
 * or two for a secondary and a primary action. It respects the device's bottom safe area.
 */
export declare function BottomCTA({ fixed, className, ...rest }: BottomCTAProps): import("react").JSX.Element;
