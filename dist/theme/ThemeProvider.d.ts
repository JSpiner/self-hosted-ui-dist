import type { ComponentPropsWithoutRef } from 'react';
export type Theme = 'light' | 'dark' | 'system';
export interface ThemeProviderProps extends ComponentPropsWithoutRef<'div'> {
    /** `system` follows the OS setting, or the nearest pinned ancestor. */
    theme?: Theme;
}
/** Themes a subtree. To theme the whole page, including `body`, use {@link applyTheme}. */
export declare function ThemeProvider({ theme, className, ...rest }: ThemeProviderProps): import("react").JSX.Element;
/** Pins the theme on an element (the document root by default). `system` removes the pin. */
export declare function applyTheme(theme: Theme, element?: HTMLElement): void;
