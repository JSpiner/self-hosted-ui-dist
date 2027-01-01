import type { ComponentPropsWithRef, ElementType } from 'react';
export interface CardProps extends ComponentPropsWithRef<'div'> {
    /** The element to render, such as `section` or `li`. */
    as?: ElementType;
    /** `none` is for content that brings its own edges, such as a `Table` or a list of rows. */
    padding?: 'none' | 'md' | 'lg';
    /** `flat` is a tinted panel with no edge, for a quiet summary that should not read as a box. */
    variant?: 'outline' | 'flat';
}
/**
 * A hairline box on the page: one list, one form, one object. It has no shadow.
 * It holds a whole piece of work, not a single number or sentence.
 */
export declare function Card({ as: Tag, padding, variant, className, ...rest }: CardProps): import("react").JSX.Element;
