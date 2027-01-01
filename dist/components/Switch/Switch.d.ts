import type { ComponentPropsWithRef } from 'react';
export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> {
    /** `lg` is the touch size: a larger track in a row at least 44px tall. */
    size?: 'sm' | 'md' | 'lg';
}
/**
 * An on/off setting that applies immediately. For a choice that is submitted
 * with a form, use `Checkbox`.
 */
export declare function Switch({ size, className, style, children, ...rest }: SwitchProps): import("react").JSX.Element;
