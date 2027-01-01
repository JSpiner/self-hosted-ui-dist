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
    /** Names the slider for assistive technology. Not needed inside a `FieldGroup`, whose label is used. */
    'aria-label'?: string;
    'aria-labelledby'?: string;
    'aria-describedby'?: string;
    id?: string;
    className?: string;
}
/** Picks a number from a range by dragging. Arrow keys step; Home and End jump to the ends. */
export declare function Slider({ value, defaultValue, onValueChange, onValueCommitted, min, max, step, disabled, name, 'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy, id, className, }: SliderProps): import("react").JSX.Element;
