import type { HTMLAttributes, ReactNode } from 'react';
export interface TopBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Centred screen title. */
    title?: ReactNode;
    /** Left side: usually a back `IconButton`. */
    leading?: ReactNode;
    /** Right side: up to two actions. */
    trailing?: ReactNode;
    /** Stay at the top while the page scrolls. */
    sticky?: boolean;
}
/** The bar at the top of a screen: navigation on the left, title in the centre, actions on the right. */
export declare function TopBar({ title, leading, trailing, sticky, className, ...rest }: TopBarProps): import("react").JSX.Element;
