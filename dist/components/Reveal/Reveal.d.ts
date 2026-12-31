import { type HTMLAttributes } from 'react';
export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
    /** Milliseconds to wait after entering the viewport. Use it to stagger siblings. */
    delay?: number;
    /** How far it rises while fading in, as a CSS length. */
    distance?: string;
    /** Hide again when it leaves the viewport, and replay on return. */
    repeat?: boolean;
}
/**
 * Fades and lifts its content into place the first time it scrolls into view.
 * Content is shown immediately when motion is reduced or the browser cannot observe it.
 */
export declare function Reveal({ delay, distance, repeat, className, style, ...rest }: RevealProps): import("react").JSX.Element;
