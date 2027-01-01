/**
 * Global colour palette. The chromatic families follow the Toss colour scale (light and dark).
 * The greys are neutral, with no hue, so colour is left for state.
 * Each family is "adaptive": the same step name resolves to a different value per theme,
 * so step 900 is always the strongest contrast against the background.
 */
export declare const colorSteps: readonly [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
export type ColorStep = (typeof colorSteps)[number];
export declare const palette: {
    readonly grey: {
        readonly light: {
            readonly 50: '#fafafa';
            readonly 100: '#f4f4f4';
            readonly 200: '#e8e8e8';
            readonly 300: '#d4d4d4';
            readonly 400: '#a3a3a3';
            readonly 500: '#8a8a8a';
            readonly 600: '#6b6b6b';
            readonly 700: '#474747';
            readonly 800: '#2a2a2a';
            readonly 900: '#0d0d0d';
        };
        readonly dark: {
            readonly 50: '#1f1f1f';
            readonly 100: '#292929';
            readonly 200: '#363636';
            readonly 300: '#464646';
            readonly 400: '#606060';
            readonly 500: '#808080';
            readonly 600: '#a3a3a3';
            readonly 700: '#c6c6c6';
            readonly 800: '#e5e5e5';
            readonly 900: '#fafafa';
        };
    };
    readonly blue: {
        readonly light: {
            readonly 50: '#e8f3ff';
            readonly 100: '#c9e2ff';
            readonly 200: '#90c2ff';
            readonly 300: '#64a8ff';
            readonly 400: '#4593fc';
            readonly 500: '#3182f6';
            readonly 600: '#2272eb';
            readonly 700: '#1b64da';
            readonly 800: '#1957c2';
            readonly 900: '#194aa6';
        };
        readonly dark: {
            readonly 50: '#202c4d';
            readonly 100: '#23386a';
            readonly 200: '#25478c';
            readonly 300: '#265ab3';
            readonly 400: '#2970d9';
            readonly 500: '#3485fa';
            readonly 600: '#449bff';
            readonly 700: '#61b0ff';
            readonly 800: '#8fcdff';
            readonly 900: '#c8e7ff';
        };
    };
    readonly red: {
        readonly light: {
            readonly 50: '#ffeeee';
            readonly 100: '#ffd4d6';
            readonly 200: '#feafb4';
            readonly 300: '#fb8890';
            readonly 400: '#f66570';
            readonly 500: '#f04452';
            readonly 600: '#e42939';
            readonly 700: '#d22030';
            readonly 800: '#bc1b2a';
            readonly 900: '#a51926';
        };
        readonly dark: {
            readonly 50: '#3c2020';
            readonly 100: '#562025';
            readonly 200: '#7a242d';
            readonly 300: '#9e2733';
            readonly 400: '#ca2f3d';
            readonly 500: '#f04251';
            readonly 600: '#fa616d';
            readonly 700: '#fe818b';
            readonly 800: '#ffa8ad';
            readonly 900: '#ffd1d3';
        };
    };
    readonly orange: {
        readonly light: {
            readonly 50: '#fff3e0';
            readonly 100: '#ffe0b0';
            readonly 200: '#ffcd80';
            readonly 300: '#ffbd51';
            readonly 400: '#ffa927';
            readonly 500: '#fe9800';
            readonly 600: '#fb8800';
            readonly 700: '#f57800';
            readonly 800: '#ed6700';
            readonly 900: '#e45600';
        };
        readonly dark: {
            readonly 50: '#3d2500';
            readonly 100: '#563200';
            readonly 200: '#804600';
            readonly 300: '#a85f00';
            readonly 400: '#cf7200';
            readonly 500: '#f18600';
            readonly 600: '#fd9528';
            readonly 700: '#ffa861';
            readonly 800: '#ffc39e';
            readonly 900: '#ffe4d6';
        };
    };
    readonly yellow: {
        readonly light: {
            readonly 50: '#fff9e7';
            readonly 100: '#ffefbf';
            readonly 200: '#ffe69b';
            readonly 300: '#ffdd78';
            readonly 400: '#ffd158';
            readonly 500: '#ffc342';
            readonly 600: '#ffb331';
            readonly 700: '#faa131';
            readonly 800: '#ee8f11';
            readonly 900: '#dd7d02';
        };
        readonly dark: {
            readonly 50: '#3d2d1a';
            readonly 100: '#724c1e';
            readonly 200: '#b56f1d';
            readonly 300: '#eb8b1e';
            readonly 400: '#ffa126';
            readonly 500: '#ffb134';
            readonly 600: '#ffc259';
            readonly 700: '#ffd68a';
            readonly 800: '#ffe5b2';
            readonly 900: '#fff1d4';
        };
    };
    readonly green: {
        readonly light: {
            readonly 50: '#f0faf6';
            readonly 100: '#aeefd5';
            readonly 200: '#76e4b8';
            readonly 300: '#3fd599';
            readonly 400: '#15c47e';
            readonly 500: '#03b26c';
            readonly 600: '#02a262';
            readonly 700: '#029359';
            readonly 800: '#028450';
            readonly 900: '#027648';
        };
        readonly dark: {
            readonly 50: '#153729';
            readonly 100: '#135338';
            readonly 200: '#136d47';
            readonly 300: '#138a59';
            readonly 400: '#13a065';
            readonly 500: '#16bb76';
            readonly 600: '#26cf88';
            readonly 700: '#4ee4a6';
            readonly 800: '#82f6c5';
            readonly 900: '#ccffea';
        };
    };
    readonly teal: {
        readonly light: {
            readonly 50: '#edf8f8';
            readonly 100: '#bce9e9';
            readonly 200: '#89d8d8';
            readonly 300: '#58c7c7';
            readonly 400: '#30b6b6';
            readonly 500: '#18a5a5';
            readonly 600: '#109595';
            readonly 700: '#0c8585';
            readonly 800: '#097575';
            readonly 900: '#076565';
        };
        readonly dark: {
            readonly 50: '#203537';
            readonly 100: '#224e51';
            readonly 200: '#226368';
            readonly 300: '#247e85';
            readonly 400: '#26939a';
            readonly 500: '#2eaab2';
            readonly 600: '#43bec7';
            readonly 700: '#65d4dc';
            readonly 800: '#9be8ee';
            readonly 900: '#d6fcff';
        };
    };
    readonly purple: {
        readonly light: {
            readonly 50: '#f9f0fc';
            readonly 100: '#edccf8';
            readonly 200: '#da9bef';
            readonly 300: '#c770e4';
            readonly 400: '#b44bd7';
            readonly 500: '#a234c7';
            readonly 600: '#9128b4';
            readonly 700: '#8222a2';
            readonly 800: '#73228e';
            readonly 900: '#65237b';
        };
        readonly dark: {
            readonly 50: '#3f2447';
            readonly 100: '#522361';
            readonly 200: '#66247b';
            readonly 300: '#7b2595';
            readonly 400: '#962fb5';
            readonly 500: '#ae3dd1';
            readonly 600: '#c353e5';
            readonly 700: '#d77cf2';
            readonly 800: '#eaacfc';
            readonly 900: '#f6d9ff';
        };
    };
    /** Translucent grey, for fills and overlays that must sit on any surface. */
    readonly greyAlpha: {
        readonly light: {
            readonly 50: 'rgba(0, 0, 0, 0.03)';
            readonly 100: 'rgba(0, 0, 0, 0.06)';
            readonly 200: 'rgba(0, 0, 0, 0.1)';
            readonly 300: 'rgba(0, 0, 0, 0.16)';
            readonly 400: 'rgba(0, 0, 0, 0.3)';
            readonly 500: 'rgba(0, 0, 0, 0.46)';
            readonly 600: 'rgba(0, 0, 0, 0.58)';
            readonly 700: 'rgba(0, 0, 0, 0.72)';
            readonly 800: 'rgba(0, 0, 0, 0.84)';
            readonly 900: 'rgba(0, 0, 0, 0.95)';
        };
        readonly dark: {
            readonly 50: 'rgba(255, 255, 255, 0.04)';
            readonly 100: 'rgba(255, 255, 255, 0.08)';
            readonly 200: 'rgba(255, 255, 255, 0.13)';
            readonly 300: 'rgba(255, 255, 255, 0.2)';
            readonly 400: 'rgba(255, 255, 255, 0.32)';
            readonly 500: 'rgba(255, 255, 255, 0.46)';
            readonly 600: 'rgba(255, 255, 255, 0.6)';
            readonly 700: 'rgba(255, 255, 255, 0.75)';
            readonly 800: 'rgba(255, 255, 255, 0.89)';
            readonly 900: '#ffffff';
        };
    };
};
export type ColorFamily = keyof typeof palette;
export declare const chromaticFamilies: readonly ['blue', 'red', 'orange', 'yellow', 'green', 'teal', 'purple'];
export type ChromaticFamily = (typeof chromaticFamilies)[number];
