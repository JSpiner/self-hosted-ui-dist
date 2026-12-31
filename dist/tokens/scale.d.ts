/** Theme-independent tokens: typography, spacing, radius, motion, layering. */
export declare const fontFamily: {
    readonly sans: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Segoe UI", Roboto, "Noto Sans KR", "Malgun Gothic", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';
    readonly mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
};
export declare const fontWeight: {
    readonly light: 300;
    readonly regular: 400;
    readonly medium: 500;
    readonly semibold: 600;
    readonly bold: 700;
};
/**
 * Type scale in px as [font size, line height].
 * t1–t7 are the main levels; st1–st13 are the in-between steps.
 */
export declare const typographyPx: {
    readonly t1: readonly [30, 40];
    readonly st1: readonly [29, 38];
    readonly st2: readonly [28, 37];
    readonly st3: readonly [27, 36];
    readonly t2: readonly [26, 35];
    readonly st4: readonly [25, 34];
    readonly st5: readonly [24, 33];
    readonly st6: readonly [23, 32];
    readonly t3: readonly [22, 31];
    readonly st7: readonly [21, 30];
    readonly t4: readonly [20, 29];
    readonly st8: readonly [19, 28];
    readonly st9: readonly [18, 27];
    readonly t5: readonly [17, 25.5];
    readonly st10: readonly [16, 24];
    readonly t6: readonly [15, 22.5];
    readonly st11: readonly [14, 21];
    readonly t7: readonly [13, 19.5];
    readonly st12: readonly [12, 18];
    readonly st13: readonly [11, 16.5];
};
export type TypographyLevel = keyof typeof typographyPx;
declare const spaceSteps: readonly [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];
export type SpaceStep = (typeof spaceSteps)[number];
export declare const space: Record<SpaceStep, string>;
export declare const radius: {
    readonly xs: string;
    readonly sm: string;
    readonly md: string;
    readonly lg: string;
    readonly xl: string;
    readonly '2xl': string;
    readonly full: '9999px';
};
/** Durations are named by what moves, not by speed, so one role can be retuned everywhere. */
export declare const duration: {
    readonly feedback: '0.2s';
    readonly fade: '0.2s';
    readonly disclosure: '0.2s';
    readonly 'disclosure-exit': '0.14s';
    readonly surface: '0.26s';
    readonly 'surface-exit': '0.24s';
    readonly sheet: '0.26s';
    readonly 'sheet-exit': '0.33s';
    readonly move: '0.3s';
};
export declare const easing: {
    readonly standard: 'ease';
    readonly exit: 'ease-in';
    readonly emphasized: 'cubic-bezier(0.32, 0.72, 0, 1)';
    readonly linear: 'linear';
};
export declare const zIndex: {
    readonly base: 0;
    readonly raised: 10;
    readonly overlay: 1000;
    readonly modal: 1400;
    readonly toast: 1800;
};
/** Min-width breakpoints in px. Media queries cannot read CSS variables, so use these from JS or Sass. */
export declare const breakpoints: {
    readonly sm: 480;
    readonly md: 768;
    readonly lg: 1280;
    readonly xl: 1600;
};
export declare const misc: {
    readonly 'border-width': '1px';
    readonly 'focus-ring-width': '2px';
    readonly 'focus-ring-offset': '2px';
    readonly 'touch-target-min': '44px';
};
export declare const typography: Record<TypographyLevel, {
    fontSize: string;
    lineHeight: string;
}>;
export {};
