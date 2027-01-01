import { type ComponentPropsWithRef, type HTMLAttributes } from 'react';
export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Shared `name` for form submission. Generated when omitted. */
    name?: string;
    disabled?: boolean;
    orientation?: 'vertical' | 'horizontal';
    /** `lg` is the touch size: larger circles in rows at least 44px tall. */
    size?: 'md' | 'lg';
}
/** Groups radios into one choice. Label it with `aria-label` or `aria-labelledby`. */
export declare function RadioGroup({ value, defaultValue, onValueChange, name, disabled, orientation, size, className, ...rest }: RadioGroupProps): import("react").JSX.Element;
export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size' | 'value'> {
    value: string;
    /** Inside a `RadioGroup` the group's size applies. */
    size?: 'md' | 'lg';
}
/** One option. Inside a `RadioGroup` its checked state and name come from the group. */
export declare function Radio({ value, size, className, style, children, onChange, ...rest }: RadioProps): import("react").JSX.Element;
