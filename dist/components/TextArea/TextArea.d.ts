import type { ComponentPropsWithRef } from 'react';
export interface TextAreaProps extends ComponentPropsWithRef<'textarea'> {
    invalid?: boolean;
    /** Grow with the content instead of scrolling. `rows` becomes the minimum height. */
    autoGrow?: boolean;
    /** `lg` is the touch size: larger text and padding, to sit next to `lg` inputs. */
    size?: 'md' | 'lg';
}
/** A multi-line text input. Give it a label with `Field`, or `aria-label`. */
export declare function TextArea({ invalid, autoGrow, size, rows, className, style, ...rest }: TextAreaProps): import("react").JSX.Element;
