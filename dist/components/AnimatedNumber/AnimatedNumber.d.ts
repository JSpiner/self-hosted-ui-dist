import { type HTMLAttributes } from 'react';
export interface AnimatedNumberProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    value: number;
    /** Passed to `Intl.NumberFormat`, e.g. `{ style: 'currency', currency: 'KRW' }`. */
    format?: Intl.NumberFormatOptions;
    locale?: string;
}
/**
 * Shows a number whose digits roll to their new value when it changes.
 * Screen readers get the plain formatted number, not the rolling digits.
 */
export declare function AnimatedNumber({ value, format, locale, className, ...rest }: AnimatedNumberProps): import("react").JSX.Element;
