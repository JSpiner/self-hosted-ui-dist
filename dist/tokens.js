// src/tokens/palette.ts
var e = [
	50,
	100,
	200,
	300,
	400,
	500,
	600,
	700,
	800,
	900
], t = {
	grey: {
		light: {
			50: "#f9fafb",
			100: "#f2f4f6",
			200: "#e5e8eb",
			300: "#d1d6db",
			400: "#b0b8c1",
			500: "#8b95a1",
			600: "#6b7684",
			700: "#4e5968",
			800: "#333d4b",
			900: "#191f28"
		},
		dark: {
			50: "#202027",
			100: "#2c2c35",
			200: "#3c3c47",
			300: "#4d4d59",
			400: "#62626d",
			500: "#7e7e87",
			600: "#9e9ea4",
			700: "#c3c3c6",
			800: "#e4e4e5",
			900: "#ffffff"
		}
	},
	blue: {
		light: {
			50: "#e8f3ff",
			100: "#c9e2ff",
			200: "#90c2ff",
			300: "#64a8ff",
			400: "#4593fc",
			500: "#3182f6",
			600: "#2272eb",
			700: "#1b64da",
			800: "#1957c2",
			900: "#194aa6"
		},
		dark: {
			50: "#202c4d",
			100: "#23386a",
			200: "#25478c",
			300: "#265ab3",
			400: "#2970d9",
			500: "#3485fa",
			600: "#449bff",
			700: "#61b0ff",
			800: "#8fcdff",
			900: "#c8e7ff"
		}
	},
	red: {
		light: {
			50: "#ffeeee",
			100: "#ffd4d6",
			200: "#feafb4",
			300: "#fb8890",
			400: "#f66570",
			500: "#f04452",
			600: "#e42939",
			700: "#d22030",
			800: "#bc1b2a",
			900: "#a51926"
		},
		dark: {
			50: "#3c2020",
			100: "#562025",
			200: "#7a242d",
			300: "#9e2733",
			400: "#ca2f3d",
			500: "#f04251",
			600: "#fa616d",
			700: "#fe818b",
			800: "#ffa8ad",
			900: "#ffd1d3"
		}
	},
	orange: {
		light: {
			50: "#fff3e0",
			100: "#ffe0b0",
			200: "#ffcd80",
			300: "#ffbd51",
			400: "#ffa927",
			500: "#fe9800",
			600: "#fb8800",
			700: "#f57800",
			800: "#ed6700",
			900: "#e45600"
		},
		dark: {
			50: "#3d2500",
			100: "#563200",
			200: "#804600",
			300: "#a85f00",
			400: "#cf7200",
			500: "#f18600",
			600: "#fd9528",
			700: "#ffa861",
			800: "#ffc39e",
			900: "#ffe4d6"
		}
	},
	yellow: {
		light: {
			50: "#fff9e7",
			100: "#ffefbf",
			200: "#ffe69b",
			300: "#ffdd78",
			400: "#ffd158",
			500: "#ffc342",
			600: "#ffb331",
			700: "#faa131",
			800: "#ee8f11",
			900: "#dd7d02"
		},
		dark: {
			50: "#3d2d1a",
			100: "#724c1e",
			200: "#b56f1d",
			300: "#eb8b1e",
			400: "#ffa126",
			500: "#ffb134",
			600: "#ffc259",
			700: "#ffd68a",
			800: "#ffe5b2",
			900: "#fff1d4"
		}
	},
	green: {
		light: {
			50: "#f0faf6",
			100: "#aeefd5",
			200: "#76e4b8",
			300: "#3fd599",
			400: "#15c47e",
			500: "#03b26c",
			600: "#02a262",
			700: "#029359",
			800: "#028450",
			900: "#027648"
		},
		dark: {
			50: "#153729",
			100: "#135338",
			200: "#136d47",
			300: "#138a59",
			400: "#13a065",
			500: "#16bb76",
			600: "#26cf88",
			700: "#4ee4a6",
			800: "#82f6c5",
			900: "#ccffea"
		}
	},
	teal: {
		light: {
			50: "#edf8f8",
			100: "#bce9e9",
			200: "#89d8d8",
			300: "#58c7c7",
			400: "#30b6b6",
			500: "#18a5a5",
			600: "#109595",
			700: "#0c8585",
			800: "#097575",
			900: "#076565"
		},
		dark: {
			50: "#203537",
			100: "#224e51",
			200: "#226368",
			300: "#247e85",
			400: "#26939a",
			500: "#2eaab2",
			600: "#43bec7",
			700: "#65d4dc",
			800: "#9be8ee",
			900: "#d6fcff"
		}
	},
	purple: {
		light: {
			50: "#f9f0fc",
			100: "#edccf8",
			200: "#da9bef",
			300: "#c770e4",
			400: "#b44bd7",
			500: "#a234c7",
			600: "#9128b4",
			700: "#8222a2",
			800: "#73228e",
			900: "#65237b"
		},
		dark: {
			50: "#3f2447",
			100: "#522361",
			200: "#66247b",
			300: "#7b2595",
			400: "#962fb5",
			500: "#ae3dd1",
			600: "#c353e5",
			700: "#d77cf2",
			800: "#eaacfc",
			900: "#f6d9ff"
		}
	},
	greyAlpha: {
		light: {
			50: "rgba(0, 23, 51, 0.02)",
			100: "rgba(2, 32, 71, 0.05)",
			200: "rgba(0, 27, 55, 0.1)",
			300: "rgba(0, 29, 58, 0.18)",
			400: "rgba(0, 25, 54, 0.31)",
			500: "rgba(3, 24, 50, 0.46)",
			600: "rgba(0, 19, 43, 0.58)",
			700: "rgba(3, 18, 40, 0.7)",
			800: "rgba(0, 12, 30, 0.8)",
			900: "rgba(2, 9, 19, 0.91)"
		},
		dark: {
			50: "rgba(209, 209, 253, 0.05)",
			100: "rgba(217, 217, 255, 0.11)",
			200: "rgba(222, 222, 255, 0.19)",
			300: "rgba(224, 224, 255, 0.27)",
			400: "rgba(232, 232, 253, 0.36)",
			500: "rgba(242, 242, 255, 0.47)",
			600: "rgba(248, 248, 255, 0.6)",
			700: "rgba(253, 253, 255, 0.75)",
			800: "rgba(253, 253, 254, 0.89)",
			900: "#ffffff"
		}
	}
}, n = [
	"blue",
	"red",
	"orange",
	"yellow",
	"green",
	"teal",
	"purple"
], 
// src/tokens/scale.ts
r = (e) => `${e / 16}rem`, i = {
	sans: "\"Pretendard Variable\", Pretendard, -apple-system, BlinkMacSystemFont, \"Apple SD Gothic Neo\", \"Segoe UI\", Roboto, \"Noto Sans KR\", \"Malgun Gothic\", sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\"",
	mono: "ui-monospace, SFMono-Regular, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace"
}, a = {
	light: 300,
	regular: 400,
	medium: 500,
	semibold: 600,
	bold: 700
}, o = {
	t1: [30, 40],
	st1: [29, 38],
	st2: [28, 37],
	st3: [27, 36],
	t2: [26, 35],
	st4: [25, 34],
	st5: [24, 33],
	st6: [23, 32],
	t3: [22, 31],
	st7: [21, 30],
	t4: [20, 29],
	st8: [19, 28],
	st9: [18, 27],
	t5: [17, 25.5],
	st10: [16, 24],
	t6: [15, 22.5],
	st11: [14, 21],
	t7: [13, 19.5],
	st12: [12, 18],
	st13: [11, 16.5]
}, s = Object.fromEntries([
	0,
	2,
	4,
	6,
	8,
	10,
	12,
	16,
	20,
	24,
	32,
	40,
	48,
	64
].map((e) => [e, r(e)])), c = {
	xs: r(4),
	sm: r(6),
	md: r(8),
	lg: r(12),
	xl: r(16),
	"2xl": r(24),
	full: "9999px"
}, l = {
	feedback: "0.2s",
	fade: "0.2s",
	disclosure: "0.2s",
	"disclosure-exit": "0.14s",
	surface: "0.26s",
	"surface-exit": "0.24s",
	sheet: "0.26s",
	"sheet-exit": "0.33s",
	move: "0.3s"
}, u = {
	standard: "ease",
	exit: "ease-in",
	emphasized: "cubic-bezier(0.32, 0.72, 0, 1)",
	linear: "linear"
}, d = {
	base: 0,
	raised: 10,
	overlay: 1e3,
	modal: 1400,
	toast: 1800
}, f = {
	sm: 480,
	md: 768,
	lg: 1280,
	xl: 1600
}, p = {
	"border-width": "1px",
	"focus-ring-width": "2px",
	"focus-ring-offset": "2px",
	"touch-target-min": "44px"
}, m = Object.fromEntries(Object.entries(o).map(([e, [t, n]]) => [e, {
	fontSize: r(t),
	lineHeight: r(n)
}])), h = (e, t) => `var(--shu-color-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}-${t})`, g = Object.fromEntries(n.flatMap((e) => [[`accent-${e}-foreground`, h(e, 600)], [`accent-${e}-background`, h(e, 50)]])), _ = {
	"label-strong": h("grey", 900),
	"label-normal": h("grey", 800),
	"label-neutral": h("grey", 700),
	"label-alternative": h("grey", 600),
	"label-assistive": h("grey", 500),
	"label-disable": h("grey", 400),
	"background-normal": {
		light: "#ffffff",
		dark: "#17171c"
	},
	"background-alternative": {
		light: "#f2f4f6",
		dark: "#101013"
	},
	"background-elevated": {
		light: "#ffffff",
		dark: "#202027"
	},
	"background-elevated-alternative": {
		light: "#f9fafb",
		dark: "#2c2c35"
	},
	"background-floating": {
		light: "#ffffff",
		dark: "#2c2c35"
	},
	"fill-alternative": h("greyAlpha", 50),
	"fill-normal": h("greyAlpha", 100),
	"fill-strong": h("greyAlpha", 200),
	"line-alternative": h("grey", 100),
	"line-normal": h("grey", 200),
	"line-strong": h("grey", 300),
	"primary-normal": h("blue", 500),
	"primary-hover": h("blue", 600),
	"primary-pressed": h("blue", 700),
	"primary-label": "#ffffff",
	"primary-subtle": h("blue", 50),
	"primary-subtle-label": h("blue", 600),
	"status-positive": h("green", 500),
	"status-positive-subtle": h("green", 50),
	"status-cautionary": h("orange", 500),
	"status-cautionary-subtle": h("orange", 50),
	"status-negative": h("red", 500),
	"status-negative-subtle": h("red", 50),
	"status-negative-subtle-label": h("red", 600),
	"status-info": h("blue", 500),
	"status-info-subtle": h("blue", 50),
	...g,
	"inverse-background": h("grey", 900),
	"inverse-label": {
		light: "#ffffff",
		dark: "#17171c"
	},
	"inverse-primary": h("blue", 400),
	"static-white": "#ffffff",
	"static-black": "#000000",
	"material-dimmer": {
		light: "rgba(0, 0, 0, 0.2)",
		dark: "rgba(0, 0, 0, 0.56)"
	},
	"interaction-inactive": h("grey", 400),
	"interaction-disable": h("grey", 100),
	"focus-ring": h("blue", 500)
}, v = {
	sm: {
		light: "0 1px 2px rgba(0, 12, 30, 0.08)",
		dark: "0 1px 2px rgba(0, 0, 0, 0.4)"
	},
	md: {
		light: "0 4px 12px rgba(0, 12, 30, 0.08), 0 1px 2px rgba(0, 12, 30, 0.04)",
		dark: "0 4px 12px rgba(0, 0, 0, 0.48), 0 1px 2px rgba(0, 0, 0, 0.32)"
	},
	lg: {
		light: "0 8px 24px rgba(0, 12, 30, 0.12), 0 2px 4px rgba(0, 12, 30, 0.04)",
		dark: "0 8px 24px rgba(0, 0, 0, 0.56), 0 2px 4px rgba(0, 0, 0, 0.32)"
	},
	xl: {
		light: "0 16px 40px rgba(0, 12, 30, 0.16), 0 4px 8px rgba(0, 12, 30, 0.06)",
		dark: "0 16px 40px rgba(0, 0, 0, 0.64), 0 4px 8px rgba(0, 0, 0, 0.4)"
	}
}, 
// src/tokens/spring.ts
y = {
	smooth: {
		duration: .35,
		bounce: 0
	},
	snappy: {
		duration: .28,
		bounce: .15
	},
	bouncy: {
		duration: .4,
		bounce: .35
	}
};
function b({ duration: e, bounce: t }, n) {
	let r = 2 * Math.PI / e, i = 1 - t;
	if (i >= 1) return 1 - Math.exp(-r * n) * (1 + r * n);
	let a = r * Math.sqrt(1 - i * i);
	return 1 - Math.exp(-i * r * n) * (Math.cos(a * n) + i * r / a * Math.sin(a * n));
}
function x({ duration: e, bounce: t }) {
	let n = 2 * Math.PI / e, r = Math.min(1 - t, 1), i = Math.log(1e3) / (r * n);
	return t === 0 ? i * 1.35 : i;
}
var S = (e, t) => Number(e.toFixed(t));
function C(e, t = 32) {
	let n = x(e);
	return {
		easing: `linear(${Array.from({ length: t + 1 }, (r, i) => i === t ? "1" : String(S(b(e, n * i / t), 4))).join(", ")})`,
		duration: `${S(n, 3)}s`
	};
}
var w = Object.fromEntries(Object.entries(y).map(([e, t]) => [e, C(t)])), 
// src/tokens/index.ts
T = (e) => `var(--shu-${e})`;
export { f as breakpoints, n as chromaticFamilies, e as colorSteps, T as cssVar, l as duration, u as easing, i as fontFamily, a as fontWeight, p as misc, t as palette, c as radius, _ as semanticColors, v as shadows, s as space, b as springPosition, y as springPresets, x as springSettleTime, C as springToCss, w as springs, m as typography, o as typographyPx, d as zIndex };

//# sourceMappingURL=tokens.js.map