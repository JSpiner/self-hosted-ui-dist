export interface ProgressBarProps {
    /** Progress from `min` to `max`. `null` means in progress with no known end. */
    value: number | null;
    min?: number;
    max?: number;
    size?: 'sm' | 'md';
    /** `brand` for the project's own measure; a status colour only when the bar itself reports that status. */
    color?: 'primary' | 'brand' | 'positive' | 'cautionary' | 'negative';
    /** Required: says what is progressing. */
    'aria-label': string;
    className?: string;
}
export declare function ProgressBar({ value, min, max, size, color, 'aria-label': ariaLabel, className, }: ProgressBarProps): import("react").JSX.Element;
