import { type ReactNode } from 'react';
export interface CarouselProps {
    /** Required: names the carousel, e.g. "추천 상품". */
    'aria-label': string;
    /** Each child is one slide. */
    children: ReactNode;
    /** Width of a slide as a CSS length. `100%` shows one at a time; smaller values let the next one peek. */
    slideWidth?: string;
    /** Space between slides as a CSS length. */
    gap?: string;
    showControls?: boolean;
    showIndicator?: boolean;
    onIndexChange?: (index: number) => void;
    className?: string;
}
/**
 * A row of slides the user swipes or scrolls through. It uses native scrolling with
 * snap points, so touch, trackpad and keyboard all work. It does not auto-advance.
 */
export declare function Carousel({ 'aria-label': ariaLabel, children, slideWidth, gap, showControls, showIndicator, onIndexChange, className, }: CarouselProps): import("react").JSX.Element;
