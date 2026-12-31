/** State that is controlled when `value` is given, and internal otherwise. */
export declare function useControllableState<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void): readonly [T, (next: T) => void];
