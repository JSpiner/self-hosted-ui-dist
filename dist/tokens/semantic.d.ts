import { type ColorFamily, type ColorStep } from './palette';
/** A value that differs per theme. A plain string means "same in both". */
export type Themed = string | {
    light: string;
    dark: string;
};
/** Reference to an adaptive palette step, e.g. `ref('grey', 900)` -> `var(--shu-color-grey-900)`. */
export declare const ref: (family: ColorFamily, step: ColorStep) => string;
/**
 * Semantic colour tokens. Components use only these, never palette steps directly.
 * Grouping follows the label / background / fill / line / primary / status model.
 */
export declare const semanticColors: {
    readonly 'label-strong': string;
    readonly 'label-normal': string;
    readonly 'label-neutral': string;
    readonly 'label-alternative': string;
    readonly 'label-assistive': string;
    readonly 'label-disable': string;
    readonly 'background-normal': {
        readonly light: '#ffffff';
        readonly dark: '#171717';
    };
    readonly 'background-alternative': {
        readonly light: '#fafafa';
        readonly dark: '#111111';
    };
    readonly 'background-elevated': {
        readonly light: '#ffffff';
        readonly dark: '#1f1f1f';
    };
    readonly 'background-floating': {
        readonly light: '#ffffff';
        readonly dark: '#242424';
    };
    readonly 'fill-alternative': string;
    readonly 'fill-normal': string;
    readonly 'fill-strong': string;
    readonly 'line-alternative': string;
    readonly 'line-normal': string;
    readonly 'line-strong': string;
    readonly 'primary-normal': {
        readonly light: '#171717';
        readonly dark: '#ededed';
    };
    readonly 'primary-label': {
        readonly light: '#fafafa';
        readonly dark: '#171717';
    };
    readonly 'primary-subtle': string;
    readonly 'primary-subtle-label': string;
    readonly 'brand-normal': string;
    readonly 'brand-strong': string;
    readonly 'brand-subtle': string;
    readonly 'brand-label': '#ffffff';
    readonly 'status-positive': string;
    readonly 'status-positive-subtle': string;
    readonly 'status-cautionary': string;
    readonly 'status-cautionary-subtle': string;
    readonly 'status-negative': string;
    readonly 'status-negative-subtle': string;
    readonly 'status-negative-subtle-label': string;
    readonly 'status-info': string;
    readonly 'status-info-subtle': string;
    readonly 'inverse-background': {
        readonly light: '#1f1f1f';
        readonly dark: '#f4f4f4';
    };
    readonly 'inverse-label': {
        readonly light: '#ffffff';
        readonly dark: '#141414';
    };
    readonly 'static-white': '#ffffff';
    readonly 'static-black': '#000000';
    readonly 'material-dimmer': {
        readonly light: 'rgba(0, 0, 0, 0.32)';
        readonly dark: 'rgba(0, 0, 0, 0.6)';
    };
    readonly 'interaction-inactive': string;
    readonly link: string;
    readonly 'focus-ring': string;
    readonly "accent-blue-background": string;
    readonly "accent-blue-foreground": string;
    readonly "accent-green-background": string;
    readonly "accent-green-foreground": string;
    readonly "accent-orange-background": string;
    readonly "accent-orange-foreground": string;
    readonly "accent-purple-background": string;
    readonly "accent-purple-foreground": string;
    readonly "accent-red-background": string;
    readonly "accent-red-foreground": string;
    readonly "accent-teal-background": string;
    readonly "accent-teal-foreground": string;
    readonly "accent-yellow-background": string;
    readonly "accent-yellow-foreground": string;
};
export type SemanticColor = keyof typeof semanticColors;
/** Shadows are theme dependent: dark surfaces need a heavier shadow to read. */
export declare const shadows: {
    readonly xs: {
        readonly light: '0 1px 2px rgba(0, 0, 0, 0.06)';
        readonly dark: '0 1px 2px rgba(0, 0, 0, 0.4)';
    };
    readonly sm: {
        readonly light: '0 1px 2px rgba(0, 0, 0, 0.05)';
        readonly dark: '0 1px 2px rgba(0, 0, 0, 0.4)';
    };
    readonly md: {
        readonly light: '0 8px 24px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.06)';
        readonly dark: '0 4px 12px rgba(0, 0, 0, 0.48), 0 1px 2px rgba(0, 0, 0, 0.32)';
    };
    readonly lg: {
        readonly light: '0 8px 28px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.04)';
        readonly dark: '0 8px 24px rgba(0, 0, 0, 0.56), 0 2px 4px rgba(0, 0, 0, 0.32)';
    };
    readonly xl: {
        readonly light: '0 20px 48px rgba(0, 0, 0, 0.16), 0 4px 8px rgba(0, 0, 0, 0.05)';
        readonly dark: '0 16px 40px rgba(0, 0, 0, 0.64), 0 4px 8px rgba(0, 0, 0, 0.4)';
    };
};
