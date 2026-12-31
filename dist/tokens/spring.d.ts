/**
 * Springs as CSS easing. A spring is described by how long it feels (`duration`, seconds)
 * and how much it overshoots (`bounce`, 0 = none). CSS cannot run a spring, so each one is
 * sampled into a `linear()` easing plus the time it takes to settle.
 */
export interface SpringPreset {
    duration: number;
    bounce: number;
}
export declare const springPresets: {
    /** No overshoot. The default for surfaces and layout changes. */
    readonly smooth: {
        readonly duration: 0.35;
        readonly bounce: 0;
    };
    /** Quick, with a barely visible overshoot. For small controls. */
    readonly snappy: {
        readonly duration: 0.28;
        readonly bounce: 0.15;
    };
    /** Clearly overshoots. For playful emphasis; use sparingly. */
    readonly bouncy: {
        readonly duration: 0.4;
        readonly bounce: 0.35;
    };
};
export type SpringName = keyof typeof springPresets;
/** Position of a unit spring at time `t` (seconds). 0 at rest start, settling on 1. */
export declare function springPosition({ duration, bounce }: SpringPreset, t: number): number;
/** Seconds until the spring stays within 0.1% of its target. */
export declare function springSettleTime({ duration, bounce }: SpringPreset): number;
export declare function springToCss(preset: SpringPreset, samples?: number): {
    easing: string;
    duration: string;
};
export declare const springs: Record<SpringName, {
    easing: string;
    duration: string;
}>;
