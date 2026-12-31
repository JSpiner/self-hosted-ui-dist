export interface SliderProps {
    value?: number;
    defaultValue?: number;
    /** Fires continuously while dragging. */
    onValueChange?: (value: number) => void;
    /** Fires once when the drag ends or a key is released. */
    onValueCommitted?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    name?: string;
    /** Required: names the slider for assistive technology. */
    'aria-label': string;
    className?: string;
}
/** Picks a number from a range by dragging. Arrow keys step; Home and End jump to the ends. */
export declare function Slider({ value, defaultValue, onValueChange, onValueCommitted, min, max, step, disabled, name, 'aria-label': ariaLabel, className, }: SliderProps): import("react").JSX.Element;
