import type { ComponentPropsWithRef } from 'react';
export interface IconButtonProps extends ComponentPropsWithRef<'button'> {
    /** Required: an icon alone has no accessible name. */
    'aria-label': string;
    variant?: 'clear' | 'fill' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}
/** A button that shows only an icon. Pass the icon as children. */
export declare function IconButton({ variant, size, className, type, ...rest }: IconButtonProps): import("react").JSX.Element;
