import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
export interface TextInputProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
    /** `box` is a framed field; `line` is an underline, for large single-question screens. */
    variant?: 'box' | 'line';
    /** `sm` (28px) fits toolbars and table headers; `lg` (44px) is the touch size. */
    size?: 'sm' | 'md' | 'lg';
    /** Marks the value as wrong. Inside a `Field` with an `error` this is set for you. */
    invalid?: boolean;
    /** Content before the text, such as an icon or a unit. */
    leading?: ReactNode;
    /** Content after the text, such as a clear button or a unit. */
    trailing?: ReactNode;
    /** `className` and `style` apply to the frame; use these for the `input` element itself. */
    inputClassName?: string;
    inputStyle?: CSSProperties;
}
/** A single-line text input. Give it a label with `Field`, or `aria-label`. */
export declare function TextInput({ variant, size, invalid, leading, trailing, className, style, inputClassName, inputStyle, type, ...rest }: TextInputProps): import("react").JSX.Element;
