import { type HTMLAttributes, type ReactNode } from 'react';
export interface SegmentedControlItem<Value extends string = string> {
    value: Value;
    label: ReactNode;
    disabled?: boolean;
}
export interface SegmentedControlProps<Value extends string = string> extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    items: ReadonlyArray<SegmentedControlItem<Value>>;
    value?: Value;
    defaultValue?: Value;
    onValueChange?: (value: Value) => void;
    /** `lg` is the touch size, 44px tall. */
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    name?: string;
    disabled?: boolean;
}
/**
 * Picks one of two to five short options that change what is shown right away,
 * such as a period or a view mode. Label it with `aria-label`.
 */
export declare function SegmentedControl<Value extends string = string>({ items, value, defaultValue, onValueChange, size, fullWidth, name, disabled, className, ...rest }: SegmentedControlProps<Value>): import("react").JSX.Element;
