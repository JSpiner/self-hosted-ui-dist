import type { ComponentPropsWithRef } from 'react';
export interface TextAreaProps extends ComponentPropsWithRef<'textarea'> {
    invalid?: boolean;
    /** Grow with the content instead of scrolling. `rows` becomes the minimum height. */
    autoGrow?: boolean;
}
/** A multi-line text input. Give it a label with `Field`, or `aria-label`. */
export declare function TextArea({ invalid, autoGrow, rows, className, style, ...rest }: TextAreaProps): import("react").JSX.Element;
