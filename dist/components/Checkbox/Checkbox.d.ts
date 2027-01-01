import { type ComponentPropsWithRef } from 'react';
export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> {
    /** Shows a dash: some, but not all, of the items this checkbox stands for are checked. */
    indeterminate?: boolean;
    /** `lg` is the touch size: a larger box in a row at least 44px tall. */
    size?: 'sm' | 'md' | 'lg';
}
/** A native checkbox with a label. Pass the label as children, or `aria-label` when there is none. */
export declare function Checkbox({ indeterminate, size, className, style, children, ref, ...rest }: CheckboxProps): import("react").JSX.Element;
