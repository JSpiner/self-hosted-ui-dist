import { type ComponentPropsWithRef } from 'react';
export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> {
    /** Shows a dash: some, but not all, of the items this checkbox stands for are checked. */
    indeterminate?: boolean;
    size?: 'sm' | 'md';
}
/** A native checkbox with a label. Pass the label as children, or `aria-label` when there is none. */
export declare function Checkbox({ indeterminate, size, className, style, children, ref, ...rest }: CheckboxProps): import("react").JSX.Element;
