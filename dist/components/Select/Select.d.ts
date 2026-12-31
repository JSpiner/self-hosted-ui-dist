import type { ReactNode } from 'react';
export interface SelectItem<Value extends string = string> {
    value: Value;
    label: ReactNode;
    disabled?: boolean;
}
export interface SelectProps<Value extends string = string> {
    items: ReadonlyArray<SelectItem<Value>>;
    value?: Value | null;
    defaultValue?: Value;
    onValueChange?: (value: Value) => void;
    placeholder?: ReactNode;
    size?: 'md' | 'lg';
    invalid?: boolean;
    disabled?: boolean;
    required?: boolean;
    /** Submitted with a surrounding form. */
    name?: string;
    id?: string;
    'aria-label'?: string;
    'aria-describedby'?: string;
    className?: string;
}
/** Picks one value from a list. Give it a label with `Field`, or `aria-label`. */
export declare function Select<Value extends string = string>({ items, value, defaultValue, onValueChange, placeholder, size, invalid, name, className, 'aria-label': ariaLabel, ...rest }: SelectProps<Value>): import("react").JSX.Element;
