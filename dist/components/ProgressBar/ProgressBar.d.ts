export interface ProgressBarProps {
    /** Progress from `min` to `max`. `null` means in progress with no known end. */
    value: number | null;
    min?: number;
    max?: number;
    size?: 'sm' | 'md';
    /** Required: says what is progressing. */
    'aria-label': string;
    className?: string;
}
export declare function ProgressBar({ value, min, max, size, 'aria-label': ariaLabel, className, }: ProgressBarProps): import("react").JSX.Element;
