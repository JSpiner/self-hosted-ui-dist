import { Fragment as i, jsx as E, jsxs as D } from "react/jsx-runtime";
import { Children as re, createContext as e, use as a, useCallback as o, useEffect as s, useId as c, useMemo as l, useRef as u, useState as d, useSyncExternalStore as f } from "react";
import { Drawer as p } from "@base-ui/react/drawer";
import { AlertDialog as m } from "@base-ui/react/alert-dialog";
import { Menu as h } from "@base-ui/react/menu";
import { Dialog as g } from "@base-ui/react/dialog";
import { Popover as _ } from "@base-ui/react/popover";
import { Progress as v } from "@base-ui/react/progress";
import { Select as y } from "@base-ui/react/select";
import { Slider as b } from "@base-ui/react/slider";
import { Tabs as x } from "@base-ui/react/tabs";
import { Toast as S } from "@base-ui/react/toast";
import { Tooltip as C } from "@base-ui/react/tooltip";
// src/utils/cx.ts
var w = (...e) => e.filter(Boolean).join(" "), T = {
	number: "_number_5c1xy_1",
	digit: "_digit_5c1xy_7",
	column: "_column_5c1xy_13",
	cell: "_cell_5c1xy_25",
	label: "_label_5c1xy_29"
}, 
// src/components/AnimatedNumber/AnimatedNumber.tsx
ee = [
	"0",
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9"
];
function t({ value: e, format: t, locale: n = "ko-KR", className: r, ...i }) {
	let a = l(() => new Intl.NumberFormat(n, t).format(e), [
		e,
		t,
		n
	]), o = [...a];
	return /* @__PURE__ */ D("span", {
		className: w(T.number, r),
		...i,
		children: [/* @__PURE__ */ E("span", {
			className: T.label,
			children: a
		}), /* @__PURE__ */ E("span", {
			"aria-hidden": "true",
			style: { display: "inline-flex" },
			children: o.map((e, t) => {
				let n = o.length - t;
				return ee.includes(e) ? /* @__PURE__ */ E("span", {
					className: T.digit,
					children: /* @__PURE__ */ E("span", {
						className: T.column,
						style: { "--_digit": Number(e) },
						children: ee.map((e) => /* @__PURE__ */ E("span", {
							className: T.cell,
							children: e
						}, e))
					})
				}, `d${n}`) : /* @__PURE__ */ E("span", { children: e }, `s${n}`);
			})
		})]
	});
}
var te = {
	badge: "_badge_1j6qe_1",
	dot: "_dot_1j6qe_14",
	sm: "_sm_1j6qe_29",
	md: "_md_1j6qe_35",
	lg: "_lg_1j6qe_41"
};
function n({ variant: e = "weak", color: t = "blue", size: n = "md", dot: r = !1, className: i, style: a, ...o }) {
	let s = r ? { "--_dot": t === "grey" ? "var(--shu-color-label-assistive)" : `var(--shu-color-${t}-500)` } : t === "grey" ? e === "weak" ? {
		"--_bg": "var(--shu-color-fill-normal)",
		"--_fg": "var(--shu-color-label-neutral)"
	} : {
		"--_bg": "var(--shu-color-inverse-background)",
		"--_fg": "var(--shu-color-inverse-label)"
	} : e === "weak" ? {
		"--_bg": `var(--shu-color-accent-${t}-background)`,
		"--_fg": `var(--shu-color-accent-${t}-foreground)`
	} : {
		"--_bg": `var(--shu-color-${t}-500)`,
		"--_fg": t === "yellow" ? "var(--shu-color-static-black)" : "var(--shu-color-static-white)"
	};
	return /* @__PURE__ */ E("span", {
		className: w(te.badge, te[n], r && te.dot, i),
		style: {
			...s,
			...a
		},
		...o
	});
}
var ne = {
	cta: "_cta_10o7h_1",
	fixed: "_fixed_10o7h_13",
	spacer: "_spacer_10o7h_31"
};
// src/components/BottomCTA/BottomCTA.tsx
function r({ fixed: e = !0, className: t, ...n }) {
	return /* @__PURE__ */ D(i, { children: [e && /* @__PURE__ */ E("div", {
		className: ne.spacer,
		"aria-hidden": "true"
	}), /* @__PURE__ */ E("div", {
		className: w(ne.cta, e && ne.fixed, t),
		...n
	})] });
}
var O = {
	backdrop: "_backdrop_h9mcx_1",
	viewport: "_viewport_h9mcx_18",
	popup: "_popup_h9mcx_28",
	handle: "_handle_h9mcx_58",
	content: "_content_h9mcx_67",
	header: "_header_h9mcx_74",
	title: "_title_h9mcx_78",
	description: "_description_h9mcx_87",
	body: "_body_h9mcx_94",
	footer: "_footer_h9mcx_104"
}, ie = {
	Root: p.Root,
	Trigger: p.Trigger,
	Close: p.Close,
	Content: 
	// src/components/BottomSheet/BottomSheet.tsx
	function({ title: e, description: t, footer: n, className: r, children: i }) {
		return /* @__PURE__ */ D(p.Portal, { children: [/* @__PURE__ */ E(p.Backdrop, { className: O.backdrop }), /* @__PURE__ */ E(p.Viewport, {
			className: O.viewport,
			children: /* @__PURE__ */ D(p.Popup, {
				className: w(O.popup, r),
				children: [/* @__PURE__ */ E("div", {
					className: O.handle,
					"aria-hidden": "true"
				}), /* @__PURE__ */ D(p.Content, {
					className: O.content,
					children: [
						/* @__PURE__ */ D("div", {
							className: O.header,
							children: [/* @__PURE__ */ E(p.Title, {
								className: O.title,
								children: e
							}), t != null && /* @__PURE__ */ E(p.Description, {
								className: O.description,
								children: t
							})]
						}),
						/* @__PURE__ */ E("div", {
							className: O.body,
							children: i
						}),
						n != null && /* @__PURE__ */ E("div", {
							className: O.footer,
							children: n
						})
					]
				})]
			})
		})] });
	}
}, k = {
	button: "_button_19sap_1",
	fullWidth: "_fullWidth_19sap_62",
	sm: "_sm_19sap_67",
	md: "_md_19sap_75",
	lg: "_lg_19sap_82",
	xl: "_xl_19sap_90",
	fill: "_fill_19sap_99",
	primary: "_primary_19sap_99",
	neutral: "_neutral_19sap_104",
	danger: "_danger_19sap_109",
	weak: "_weak_19sap_114",
	outline: "_outline_19sap_124",
	label: "_label_19sap_143",
	icon: "_icon_19sap_148",
	spinner: "_spinner_19sap_158",
	spin: "_spin_19sap_158"
};
// src/components/Button/Button.tsx
function ae({ variant: e = "fill", color: t = "primary", size: n = "md", fullWidth: r = !1, loading: i = !1, leading: a, trailing: o, className: s, children: c, type: l = "button", disabled: u, onClick: d, ...f }) {
	let p = [
		k.button,
		k[e],
		k[t],
		k[n],
		r && k.fullWidth,
		s
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ D("button", {
		...f,
		type: l,
		className: p,
		disabled: u,
		"aria-disabled": i || f["aria-disabled"],
		"aria-busy": i || void 0,
		"data-loading": i ? "" : void 0,
		onClick: i ? (e) => e.preventDefault() : d,
		children: [
			a != null && /* @__PURE__ */ E("span", {
				className: k.icon,
				children: a
			}),
			/* @__PURE__ */ E("span", {
				className: k.label,
				children: c
			}),
			o != null && /* @__PURE__ */ E("span", {
				className: k.icon,
				children: o
			}),
			i && /* @__PURE__ */ E("span", {
				className: k.spinner,
				"aria-hidden": "true"
			})
		]
	});
}
var oe = {
	card: "_card_3hhz4_1",
	outline: "_outline_3hhz4_9",
	flat: "_flat_3hhz4_14",
	"padding-none": "_padding-none_3hhz4_18",
	"padding-md": "_padding-md_3hhz4_22",
	"padding-lg": "_padding-lg_3hhz4_26"
};
// src/components/Card/Card.tsx
function se({ as: e = "div", padding: t = "lg", variant: n = "outline", className: r, ...i }) {
	return /* @__PURE__ */ E(e, {
		className: w(oe.card, oe[n], oe[`padding-${t}`], r),
		...i
	});
}
// src/icons/index.tsx
var A = {
	width: "1em",
	height: "1em",
	viewBox: "0 0 20 20",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": !0
}, ce = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M5 5l10 10M15 5L5 15" })
}), le = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M4 10.5l4 4 8-8.5" })
}), ue = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M5 7.5l5 5 5-5" })
}), de = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M12.5 5l-5 5 5 5" })
}), et = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M7.5 5l5 5-5 5" })
}), tt = {
	button: "_button_fqy9h_1",
	fill: "_fill_fqy9h_51",
	outline: "_outline_fqy9h_55",
	sm: "_sm_fqy9h_59",
	md: "_md_fqy9h_64",
	lg: "_lg_fqy9h_69"
};
// src/components/IconButton/IconButton.tsx
function j({ variant: e = "clear", size: t = "md", className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ E("button", {
		type: r,
		className: w(tt.button, e !== "clear" && tt[e], tt[t], n),
		...i
	});
}
var M = {
	root: "_root_4c2or_1",
	track: "_track_4c2or_6",
	slide: "_slide_4c2or_31",
	controls: "_controls_4c2or_38",
	dots: "_dots_4c2or_59",
	dot: "_dot_4c2or_59",
	status: "_status_4c2or_83"
};
// src/components/Carousel/Carousel.tsx
function nt({ "aria-label": e, children: t, slideWidth: n = "100%", gap: r = "var(--shu-space-12)", showControls: i = !0, showIndicator: a = !0, onIndexChange: c, className: l }) {
	let f = re.toArray(t), p = u(null), [m, h] = d(0), g = u(c);
	g.current = c;
	let _ = o(() => {
		let e = p.current;
		if (!e) return;
		let t = 0, n = 1e400;
		Array.from(e.children).forEach((r, i) => {
			let a = Math.abs(r.offsetLeft - e.offsetLeft - e.scrollLeft);
			a < n && (n = a, t = i);
		}), h((e) => (e !== t && g.current?.(t), t));
	}, []);
	s(() => {
		let e = p.current;
		if (e) return e.addEventListener("scroll", _, { passive: !0 }), () => e.removeEventListener("scroll", _);
	}, [_]);
	let v = (e) => {
		let t = p.current, n = t?.children[e];
		t && n && t.scrollTo({ left: n.offsetLeft - t.offsetLeft });
	}, y = f.length - 1;
	return /* @__PURE__ */ D("section", {
		"aria-roledescription": "carousel",
		"aria-label": e,
		className: w(M.root, l),
		style: {
			"--_slide-width": n,
			"--_gap": r
		},
		children: [
			/* @__PURE__ */ E("ul", {
				ref: p,
				className: M.track,
				tabIndex: 0,
				children: f.map((e, t) => /* @__PURE__ */ E("li", {
					className: M.slide,
					"aria-roledescription": "slide",
					"aria-label": `${t + 1} / ${f.length}`,
					children: e
				}, t))
			}),
			i && f.length > 1 && /* @__PURE__ */ D("div", {
				className: M.controls,
				children: [/* @__PURE__ */ E(j, {
					"aria-label": "이전",
					disabled: m === 0,
					onClick: () => v(m - 1),
					children: /* @__PURE__ */ E(de, {})
				}), /* @__PURE__ */ E(j, {
					"aria-label": "다음",
					disabled: m >= y,
					onClick: () => v(m + 1),
					children: /* @__PURE__ */ E(et, {})
				})]
			}),
			a && f.length > 1 && /* @__PURE__ */ E("div", {
				className: M.dots,
				"aria-hidden": "true",
				children: f.map((e, t) => /* @__PURE__ */ E("span", {
					className: M.dot,
					"data-active": t === m ? "" : void 0
				}, t))
			}),
			/* @__PURE__ */ E("span", {
				className: M.status,
				"aria-live": "polite",
				children: `${m + 1} / ${f.length}`
			})
		]
	});
}
// src/utils/mergeRefs.ts
function rt(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
var N = {
	root: "_root_ming0_1",
	input: "_input_ming0_12",
	control: "_control_ming0_17",
	box: "_box_ming0_37",
	sm: "_sm_ming0_81",
	md: "_md_ming0_85"
};
// src/components/Checkbox/Checkbox.tsx
function it({ indeterminate: e = !1, size: t = "md", className: n, style: r, children: i, ref: a, ...o }) {
	let c = u(null);
	return s(() => {
		c.current && (c.current.indeterminate = e);
	}, [e]), /* @__PURE__ */ D("label", {
		className: w(N.root, n),
		style: r,
		children: [/* @__PURE__ */ D("span", {
			className: w(N.control, N[t]),
			children: [/* @__PURE__ */ E("input", {
				ref: rt(c, a),
				type: "checkbox",
				className: N.input,
				...o
			}), /* @__PURE__ */ E("span", {
				className: N.box,
				children: /* @__PURE__ */ E("svg", {
					viewBox: "0 0 16 16",
					fill: "none",
					"aria-hidden": "true",
					children: /* @__PURE__ */ E("path", {
						d: e ? "M3.5 8h9" : "M3 8.5l3.2 3.2L13 4.8",
						stroke: "currentColor",
						strokeWidth: "2.2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			})]
		}), i != null && /* @__PURE__ */ E("span", { children: i })]
	});
}
var at = {
	collapse: "_collapse_pd03m_1",
	inner: "_inner_pd03m_15"
};
// src/components/Collapse/Collapse.tsx
function ot({ open: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ E("div", {
		className: w(at.collapse, t),
		"data-open": e ? "" : void 0,
		...r,
		children: /* @__PURE__ */ E("div", {
			className: at.inner,
			inert: !e,
			children: n
		})
	});
}
var P = {
	backdrop: "_backdrop_1l13q_1",
	popup: "_popup_1l13q_12",
	title: "_title_1l13q_43",
	description: "_description_1l13q_52",
	actions: "_actions_1l13q_60"
};
// src/components/Dialog/Dialog.tsx
function st({ open: e, onOpenChange: t, title: n, description: r, confirmLabel: i = "확인", onConfirm: a, cancelLabel: o, onCancel: s, tone: c = "primary" }) {
	return /* @__PURE__ */ E(m.Root, {
		open: e,
		onOpenChange: (e) => t(e),
		children: /* @__PURE__ */ D(m.Portal, { children: [/* @__PURE__ */ E(m.Backdrop, { className: P.backdrop }), /* @__PURE__ */ D(m.Popup, {
			className: P.popup,
			children: [
				/* @__PURE__ */ E(m.Title, {
					className: P.title,
					children: n
				}),
				r != null && /* @__PURE__ */ E(m.Description, {
					className: P.description,
					children: r
				}),
				/* @__PURE__ */ D("div", {
					className: P.actions,
					children: [o != null && /* @__PURE__ */ E(m.Close, {
						render: /* @__PURE__ */ E(ae, { variant: "outline" }),
						onClick: s,
						children: o
					}), /* @__PURE__ */ E(m.Close, {
						render: /* @__PURE__ */ E(ae, { color: c }),
						onClick: a,
						children: i
					})]
				})
			]
		})] })
	});
}
function ct(e) {
	return /* @__PURE__ */ E(st, { ...e });
}
function lt({ cancelLabel: e = "취소", ...t }) {
	return /* @__PURE__ */ E(st, {
		cancelLabel: e,
		...t
	});
}
var F = {
	divider: "_divider_1e9pr_1",
	horizontal: "_horizontal_1e9pr_8",
	vertical: "_vertical_1e9pr_14",
	section: "_section_1e9pr_21"
};
// src/components/Divider/Divider.tsx
function ut({ orientation: e = "horizontal", variant: t = "line", inset: n, className: r, style: i, ...a }) {
	let o = e === "vertical";
	return /* @__PURE__ */ E("div", {
		role: "separator",
		"aria-orientation": o ? "vertical" : void 0,
		className: w(F.divider, o ? F.vertical : F.horizontal, t === "section" && !o && F.section, r),
		style: {
			...n ? { "--_inset": n } : null,
			...i
		},
		...a
	});
}
var I = {
	field: "_field_1ud8z_1",
	label: "_label_1ud8z_9",
	required: "_required_1ud8z_16",
	message: "_message_1ud8z_21",
	error: "_error_1ud8z_28"
}, 
// src/components/Field/Field.tsx
dt = e(null);
function en({ label: e, description: t, error: n, required: r = !1, disabled: i = !1, id: a, className: o, children: s, ...u }) {
	let d = c(), f = a ?? d, p = `${f}-message`, m = n != null && n !== !1 && n !== "", h = m ? n : t, g = h != null && h !== !1 && h !== "", _ = l(() => ({
		id: f,
		describedBy: g ? p : void 0,
		invalid: m,
		disabled: i,
		required: r
	}), [
		f,
		g,
		p,
		m,
		i,
		r
	]);
	return /* @__PURE__ */ E(dt, {
		value: _,
		children: /* @__PURE__ */ D("div", {
			className: w(I.field, o),
			...u,
			children: [
				/* @__PURE__ */ D("label", {
					htmlFor: f,
					className: I.label,
					children: [e, r && /* @__PURE__ */ E("span", {
						className: I.required,
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				s,
				g && /* @__PURE__ */ E("p", {
					id: p,
					className: w(I.message, m && I.error),
					role: m ? "alert" : void 0,
					children: h
				})
			]
		})
	});
}
function L(e) {
	let t = a(dt), n = e.invalid ?? t?.invalid ?? !1;
	return {
		id: e.id ?? t?.id,
		disabled: e.disabled ?? t?.disabled,
		required: e.required ?? t?.required,
		invalid: n,
		"aria-invalid": n || void 0,
		"aria-describedby": [e["aria-describedby"], t?.describedBy].filter(Boolean).join(" ") || void 0
	};
}
var R = {
	row: "_row_h1o9q_1",
	interactive: "_interactive_h1o9q_18",
	leading: "_leading_h1o9q_51",
	trailing: "_trailing_h1o9q_52",
	text: "_text_h1o9q_65",
	title: "_title_h1o9q_73",
	description: "_description_h1o9q_80",
	chevron: "_chevron_h1o9q_86"
};
// src/components/ListRow/ListRow.tsx
function tn({ title: e, description: t, leading: n, trailing: r, href: a, onClick: o, chevron: s, disabled: c, className: l }) {
	let u = a != null || o != null, d = /* @__PURE__ */ D(i, { children: [
		n != null && /* @__PURE__ */ E("span", {
			className: R.leading,
			children: n
		}),
		/* @__PURE__ */ D("span", {
			className: R.text,
			children: [/* @__PURE__ */ E("span", {
				className: R.title,
				children: e
			}), t != null && /* @__PURE__ */ E("span", {
				className: R.description,
				children: t
			})]
		}),
		(r != null || (s ?? u)) && /* @__PURE__ */ D("span", {
			className: R.trailing,
			children: [r, (s ?? u) && /* @__PURE__ */ E("span", {
				className: R.chevron,
				children: /* @__PURE__ */ E(et, {})
			})]
		})
	] }), f = w(R.row, u && R.interactive, l);
	return a != null && !c ? /* @__PURE__ */ E("a", {
		href: a,
		onClick: o,
		className: f,
		children: d
	}) : u ? /* @__PURE__ */ E("button", {
		type: "button",
		onClick: o,
		disabled: c,
		className: f,
		children: d
	}) : /* @__PURE__ */ E("div", {
		className: f,
		children: d
	});
}
var z = {
	positioner: "_positioner_deybr_1",
	popup: "_popup_deybr_6",
	item: "_item_deybr_38",
	danger: "_danger_deybr_60",
	groupLabel: "_groupLabel_deybr_64",
	separator: "_separator_deybr_72"
}, nn = {
	Root: h.Root,
	Trigger: h.Trigger,
	Content: 
	// src/components/Menu/Menu.tsx
	function({ side: e = "bottom", align: t = "start", className: n, children: r }) {
		return /* @__PURE__ */ E(h.Portal, { children: /* @__PURE__ */ E(h.Positioner, {
			side: e,
			align: t,
			sideOffset: 6,
			className: z.positioner,
			children: /* @__PURE__ */ E(h.Popup, {
				className: w(z.popup, n),
				children: r
			})
		}) });
	},
	Item: function({ tone: e = "default", className: t, ...n }) {
		return /* @__PURE__ */ E(h.Item, {
			className: w(z.item, e === "danger" && z.danger, t),
			...n
		});
	},
	Group: h.Group,
	GroupLabel: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(h.GroupLabel, {
			className: w(z.groupLabel, e),
			...t
		});
	},
	Separator: function() {
		return /* @__PURE__ */ E("div", {
			role: "separator",
			className: z.separator
		});
	}
}, B = {
	backdrop: "_backdrop_afd1h_1",
	popup: "_popup_afd1h_12",
	sm: "_sm_afd1h_46",
	md: "_md_afd1h_50",
	lg: "_lg_afd1h_54",
	header: "_header_afd1h_58",
	heading: "_heading_afd1h_65",
	title: "_title_afd1h_70",
	description: "_description_afd1h_79",
	close: "_close_afd1h_86",
	body: "_body_afd1h_90",
	footer: "_footer_afd1h_99"
};
function rn({ className: e, ...t }) {
	return /* @__PURE__ */ E("div", {
		className: w(B.footer, e),
		...t
	});
}
var an = {
	Root: g.Root,
	Trigger: g.Trigger,
	Close: g.Close,
	Content: 
	// src/components/Modal/Modal.tsx
	function({ title: e, description: t, size: n = "md", footer: r, hideClose: i = !1, closeLabel: a = "닫기", className: o, children: s }) {
		return /* @__PURE__ */ D(g.Portal, { children: [/* @__PURE__ */ E(g.Backdrop, { className: B.backdrop }), /* @__PURE__ */ D(g.Popup, {
			className: w(B.popup, B[n], o),
			children: [
				/* @__PURE__ */ D("div", {
					className: B.header,
					children: [/* @__PURE__ */ D("div", {
						className: B.heading,
						children: [/* @__PURE__ */ E(g.Title, {
							className: B.title,
							children: e
						}), t != null && /* @__PURE__ */ E(g.Description, {
							className: B.description,
							children: t
						})]
					}), !i && /* @__PURE__ */ E(g.Close, { render: /* @__PURE__ */ E(j, {
						"aria-label": a,
						size: "sm",
						className: B.close,
						children: /* @__PURE__ */ E(ce, {})
					}) })]
				}),
				/* @__PURE__ */ E("div", {
					className: B.body,
					children: s
				}),
				r != null && /* @__PURE__ */ E(rn, { children: r })
			]
		})] });
	}
}, on = {
	positioner: "_positioner_wl5cx_1",
	popup: "_popup_wl5cx_6",
	title: "_title_wl5cx_38"
}, sn = {
	Root: _.Root,
	Trigger: _.Trigger,
	Close: _.Close,
	Content: 
	// src/components/Popover/Popover.tsx
	function({ title: e, side: t = "bottom", align: n = "center", className: r, children: i }) {
		return /* @__PURE__ */ E(_.Portal, { children: /* @__PURE__ */ E(_.Positioner, {
			side: t,
			align: n,
			sideOffset: 8,
			className: on.positioner,
			children: /* @__PURE__ */ D(_.Popup, {
				className: w(on.popup, r),
				children: [e != null && /* @__PURE__ */ E(_.Title, {
					className: on.title,
					children: e
				}), i]
			})
		}) });
	}
}, V = {
	track: "_track_1l32s_1",
	indicator: "_indicator_1l32s_10",
	sweep: "_sweep_1l32s_66",
	pulse: "_pulse_1l32s_66",
	brand: "_brand_1l32s_30",
	positive: "_positive_1l32s_34",
	cautionary: "_cautionary_1l32s_38",
	negative: "_negative_1l32s_42",
	sm: "_sm_1l32s_46",
	md: "_md_1l32s_50"
};
// src/components/ProgressBar/ProgressBar.tsx
function cn({ value: e, min: t = 0, max: n = 100, size: r = "md", color: i = "primary", "aria-label": a, className: o }) {
	return /* @__PURE__ */ E(v.Root, {
		value: e,
		min: t,
		max: n,
		"aria-label": a,
		className: o,
		children: /* @__PURE__ */ E(v.Track, {
			className: w(V.track, V[r]),
			children: /* @__PURE__ */ E(v.Indicator, { className: w(V.indicator, i !== "primary" && V[i]) })
		})
	});
}
// src/utils/useControllableState.ts
function ln(e, t, n) {
	let [r, i] = d(t), a = e !== void 0, s = o((e) => {
		a || i(e), n?.(e);
	}, [a, n]);
	return [a ? e : r, s];
}
var H = {
	group: "_group_6lb7s_1",
	horizontal: "_horizontal_6lb7s_10",
	root: "_root_6lb7s_15",
	input: "_input_6lb7s_26",
	control: "_control_6lb7s_31",
	circle: "_circle_6lb7s_51"
}, 
// src/components/Radio/Radio.tsx
un = e(null);
function dn({ value: e, defaultValue: t, onValueChange: n, name: r, disabled: i = !1, orientation: a = "vertical", className: o, ...s }) {
	let u = c(), [d, f] = ln(e, t, n), p = r ?? u, m = l(() => ({
		name: p,
		value: d,
		disabled: i,
		select: f
	}), [
		p,
		d,
		i,
		f
	]);
	return /* @__PURE__ */ E(un, {
		value: m,
		children: /* @__PURE__ */ E("div", {
			role: "radiogroup",
			"aria-orientation": a,
			"aria-disabled": i || void 0,
			className: w(H.group, a === "horizontal" && H.horizontal, o),
			...s
		})
	});
}
function er({ value: e, className: t, style: n, children: r, onChange: i, ...o }) {
	let s = a(un), c = s ? {
		name: s.name,
		checked: s.value === e,
		disabled: s.disabled || o.disabled
	} : null;
	return /* @__PURE__ */ D("label", {
		className: w(H.root, t),
		style: n,
		children: [/* @__PURE__ */ D("span", {
			className: H.control,
			children: [/* @__PURE__ */ E("input", {
				...o,
				...c,
				type: "radio",
				value: e,
				className: H.input,
				onChange: (t) => {
					i?.(t), t.target.checked && s?.select(e);
				}
			}), /* @__PURE__ */ E("span", { className: H.circle })]
		}), r != null && /* @__PURE__ */ E("span", { children: r })]
	});
}
var tr = { reveal: "_reveal_r8vcj_1" };
// src/components/Reveal/Reveal.tsx
function nr({ delay: e = 0, distance: t, repeat: n = !1, className: r, style: i, ...a }) {
	let o = u(null), [c, l] = d(!1);
	s(() => {
		let e = o.current;
		if (!e || typeof IntersectionObserver > "u") {
			l(!0);
			return;
		}
		let t = new IntersectionObserver(([e]) => {
			e && (e.isIntersecting ? (l(!0), n || t.disconnect()) : n && l(!1));
		}, { threshold: .15 });
		return t.observe(e), () => t.disconnect();
	}, [n]);
	let f = {
		"--_delay": `${e}ms`,
		...t ? { "--_distance": t } : null
	};
	return /* @__PURE__ */ E("div", {
		ref: o,
		className: w(tr.reveal, r),
		"data-hidden": c ? void 0 : "",
		style: {
			...f,
			...i
		},
		...a
	});
}
var U = {
	header: "_header_1wjyw_1",
	text: "_text_1wjyw_9",
	title: "_title_1wjyw_14",
	description: "_description_1wjyw_23",
	action: "_action_1wjyw_30"
};
// src/components/SectionHeader/SectionHeader.tsx
function rr({ title: e, description: t, action: n, as: r = "h2", className: i }) {
	return /* @__PURE__ */ D("div", {
		className: w(U.header, i),
		children: [/* @__PURE__ */ D("div", {
			className: U.text,
			children: [/* @__PURE__ */ E(r, {
				className: U.title,
				children: e
			}), t != null && /* @__PURE__ */ E("p", {
				className: U.description,
				children: t
			})]
		}), n != null && /* @__PURE__ */ E("div", {
			className: U.action,
			children: n
		})]
	});
}
var W = {
	root: "_root_15qay_1",
	fullWidth: "_fullWidth_15qay_10",
	segment: "_segment_15qay_13",
	input: "_input_15qay_29",
	sm: "_sm_15qay_53",
	md: "_md_15qay_60"
};
// src/components/SegmentedControl/SegmentedControl.tsx
function ir({ items: e, value: t, defaultValue: n, onValueChange: r, size: i = "md", fullWidth: a = !1, name: o, disabled: s = !1, className: l, ...u }) {
	let d = c(), [f, p] = ln(t, n ?? e[0]?.value, r);
	return /* @__PURE__ */ E("div", {
		role: "radiogroup",
		className: w(W.root, W[i], a && W.fullWidth, l),
		...u,
		children: e.map((e) => /* @__PURE__ */ D("label", {
			className: W.segment,
			children: [/* @__PURE__ */ E("input", {
				type: "radio",
				className: W.input,
				name: o ?? d,
				value: e.value,
				checked: f === e.value,
				disabled: s || e.disabled,
				onChange: () => p(e.value)
			}), e.label]
		}, e.value))
	});
}
var G = {
	trigger: "_trigger_1hqh2_1",
	md: "_md_1hqh2_47",
	lg: "_lg_1hqh2_54",
	value: "_value_1hqh2_62",
	icon: "_icon_1hqh2_71",
	positioner: "_positioner_1hqh2_83",
	popup: "_popup_1hqh2_88",
	item: "_item_1hqh2_120",
	indicator: "_indicator_1hqh2_149"
};
// src/components/Select/Select.tsx
function ar({ items: e, value: t, defaultValue: n, onValueChange: r, placeholder: i = "선택", size: a = "md", invalid: o, name: s, className: c, "aria-label": l, ...u }) {
	let d = L({
		...u,
		invalid: o
	});
	return /* @__PURE__ */ D(y.Root, {
		items: e,
		value: t,
		defaultValue: n,
		onValueChange: (e) => {
			e != null && r?.(e);
		},
		name: s,
		disabled: d.disabled,
		required: d.required,
		children: [/* @__PURE__ */ D(y.Trigger, {
			id: d.id,
			"aria-label": l,
			"aria-invalid": d["aria-invalid"],
			"aria-describedby": d["aria-describedby"],
			"data-invalid": d.invalid ? "" : void 0,
			className: w(G.trigger, G[a], c),
			children: [/* @__PURE__ */ E(y.Value, {
				className: G.value,
				placeholder: i
			}), /* @__PURE__ */ E(y.Icon, {
				className: G.icon,
				children: /* @__PURE__ */ E(ue, {})
			})]
		}), /* @__PURE__ */ E(y.Portal, { children: /* @__PURE__ */ E(y.Positioner, {
			alignItemWithTrigger: !1,
			sideOffset: 6,
			className: G.positioner,
			children: /* @__PURE__ */ E(y.Popup, {
				className: G.popup,
				children: /* @__PURE__ */ E(y.List, { children: e.map((e) => /* @__PURE__ */ D(y.Item, {
					value: e.value,
					disabled: e.disabled,
					className: G.item,
					children: [/* @__PURE__ */ E(y.ItemText, { children: e.label }), /* @__PURE__ */ E(y.ItemIndicator, {
						className: G.indicator,
						children: /* @__PURE__ */ E(le, {})
					})]
				}, e.value)) })
			})
		}) })]
	});
}
var or = {
	skeleton: "_skeleton_1uwv1_1",
	shimmer: "_shimmer_1uwv1_37",
	text: "_text_1uwv1_24",
	circle: "_circle_1uwv1_29"
}, 
// src/components/Skeleton/Skeleton.tsx
sr = (e) => typeof e == "number" ? `${e}px` : e;
function cr({ variant: e = "rect", width: t, height: n, radius: r, className: i, style: a, ...o }) {
	let s = e === "circle" ? t ?? n : void 0, c = {
		"--_width": sr(s ?? t),
		"--_height": sr(s ?? n),
		"--_radius": sr(r)
	};
	return /* @__PURE__ */ E("span", {
		"aria-hidden": "true",
		className: w(or.skeleton, e === "text" && or.text, e === "circle" && or.circle, i),
		style: {
			...c,
			...a
		},
		...o
	});
}
var K = {
	root: "_root_1i5e5_1",
	control: "_control_1i5e5_5",
	track: "_track_1i5e5_20",
	indicator: "_indicator_1i5e5_28",
	thumb: "_thumb_1i5e5_33"
};
// src/components/Slider/Slider.tsx
function lr({ value: e, defaultValue: t, onValueChange: n, onValueCommitted: r, min: i = 0, max: a = 100, step: o = 1, disabled: s, name: c, "aria-label": l, className: u }) {
	return /* @__PURE__ */ E(b.Root, {
		value: e,
		defaultValue: e === void 0 ? t ?? i : void 0,
		onValueChange: (e) => n?.(e),
		onValueCommitted: (e) => r?.(e),
		min: i,
		max: a,
		step: o,
		disabled: s,
		name: c,
		className: w(K.root, u),
		children: /* @__PURE__ */ E(b.Control, {
			className: K.control,
			children: /* @__PURE__ */ D(b.Track, {
				className: K.track,
				children: [/* @__PURE__ */ E(b.Indicator, { className: K.indicator }), /* @__PURE__ */ E(b.Thumb, {
					className: K.thumb,
					"aria-label": l
				})]
			})
		})
	});
}
var ur = {
	spinner: "_spinner_dahp3_1",
	spin: "_spin_dahp3_1",
	label: "_label_dahp3_13"
}, 
// src/components/Spinner/Spinner.tsx
dr = {
	sm: "1rem",
	md: "1.5rem",
	lg: "2rem"
};
function ei({ size: e = "md", label: t = "불러오는 중", className: n, style: r, ...i }) {
	return /* @__PURE__ */ D("span", {
		role: t ? "status" : void 0,
		className: n,
		style: {
			"--_size": dr[e],
			...r
		},
		...i,
		children: [/* @__PURE__ */ E("span", {
			"aria-hidden": "true",
			className: ur.spinner
		}), t && /* @__PURE__ */ E("span", {
			className: ur.label,
			children: t
		})]
	});
}
var q = {
	root: "_root_irj9r_1",
	input: "_input_irj9r_12",
	control: "_control_irj9r_17",
	track: "_track_irj9r_35",
	sm: "_sm_irj9r_76",
	md: "_md_irj9r_81"
};
// src/components/Switch/Switch.tsx
function ti({ size: e = "md", className: t, style: n, children: r, ...i }) {
	return /* @__PURE__ */ D("label", {
		className: w(q.root, t),
		style: n,
		children: [/* @__PURE__ */ D("span", {
			className: w(q.control, q[e]),
			children: [/* @__PURE__ */ E("input", {
				type: "checkbox",
				role: "switch",
				className: q.input,
				...i
			}), /* @__PURE__ */ E("span", { className: q.track })]
		}), r != null && /* @__PURE__ */ E("span", { children: r })]
	});
}
var J = {
	scroll: "_scroll_1jbri_1",
	table: "_table_1jbri_6",
	interactive: "_interactive_1jbri_48",
	compact: "_compact_1jbri_58"
};
// src/components/Table/Table.tsx
function ni({ density: e = "normal", interactive: t = !1, className: n, ...r }) {
	return /* @__PURE__ */ E("div", {
		className: J.scroll,
		children: /* @__PURE__ */ E("table", {
			className: w(J.table, e === "compact" && J.compact, t && J.interactive, n),
			...r
		})
	});
}
var Y = {
	list: "_list_14vnd_1",
	line: "_line_14vnd_8",
	chip: "_chip_14vnd_13",
	tab: "_tab_14vnd_16",
	fullWidth: "_fullWidth_14vnd_40",
	indicator: "_indicator_14vnd_79",
	panel: "_panel_14vnd_95"
}, ri = {
	Root: x.Root,
	List: 
	// src/components/Tabs/Tabs.tsx
	function({ fullWidth: e = !1, variant: t = "line", className: n, children: r, ...i }) {
		return /* @__PURE__ */ D(x.List, {
			className: w(Y.list, Y[t], e && Y.fullWidth, n),
			...i,
			children: [r, t === "line" && /* @__PURE__ */ E(x.Indicator, { className: Y.indicator })]
		});
	},
	Tab: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(x.Tab, {
			className: w(Y.tab, e),
			...t
		});
	},
	Panel: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(x.Panel, {
			className: w(Y.panel, e),
			...t
		});
	}
}, ii = {
	text: "_text_1ftrm_1",
	truncate: "_truncate_1ftrm_11",
	clamp: "_clamp_1ftrm_17"
}, 
// src/components/Text/Text.tsx
ai = {
	strong: "var(--shu-color-label-strong)",
	normal: "var(--shu-color-label-normal)",
	neutral: "var(--shu-color-label-neutral)",
	alternative: "var(--shu-color-label-alternative)",
	assistive: "var(--shu-color-label-assistive)",
	disable: "var(--shu-color-label-disable)",
	primary: "var(--shu-color-primary-normal)",
	positive: "var(--shu-color-status-positive)",
	cautionary: "var(--shu-color-status-cautionary)",
	negative: "var(--shu-color-status-negative)",
	inherit: "inherit"
}, oi = /* @__PURE__ */ new Set([
	"t1",
	"st1",
	"st2",
	"st3",
	"t2",
	"st4",
	"st5",
	"st6",
	"t3",
	"st7",
	"t4"
]);
function si({ as: e = "span", level: t = "t5", weight: n = "regular", color: r = "normal", truncate: i = !1, lineClamp: a, className: o, style: s, ...c }) {
	let l = {
		"--_size": `var(--shu-typo-${t}-size)`,
		"--_line-height": `var(--shu-typo-${t}-line-height)`,
		"--_weight": `var(--shu-font-weight-${n})`,
		"--_color": ai[r],
		...oi.has(t) ? { "--_tracking": "var(--shu-tracking-tight)" } : null,
		...a ? { "--_lines": a } : null
	};
	return /* @__PURE__ */ E(e, {
		className: w(ii.text, i && ii.truncate, a ? ii.clamp : null, o),
		style: {
			...l,
			...s
		},
		...c
	});
}
var ci = {
	control: "_control_1gqe8_1",
	textarea: "_textarea_1gqe8_38",
	autoGrow: "_autoGrow_1gqe8_61"
};
// src/components/TextArea/TextArea.tsx
function li({ invalid: e, autoGrow: t = !1, rows: n = 3, className: r, style: i, ...a }) {
	let { invalid: o, ...s } = L({
		...a,
		invalid: e
	});
	return /* @__PURE__ */ E("div", {
		className: w(ci.control, r),
		style: i,
		"data-invalid": o ? "" : void 0,
		"data-disabled": s.disabled ? "" : void 0,
		children: /* @__PURE__ */ E("textarea", {
			...a,
			...s,
			rows: n,
			className: w(ci.textarea, t && ci.autoGrow),
			style: t ? { "--_rows": n } : void 0
		})
	});
}
var X = {
	button: "_button_hmozs_1",
	underline: "_underline_hmozs_45",
	sm: "_sm_hmozs_50",
	md: "_md_hmozs_55",
	lg: "_lg_hmozs_60",
	primary: "_primary_hmozs_65",
	neutral: "_neutral_hmozs_69",
	danger: "_danger_hmozs_73",
	icon: "_icon_hmozs_77"
};
// src/components/TextButton/TextButton.tsx
function ui({ color: e = "primary", size: t = "md", underline: n = !1, leading: r, trailing: i, className: a, children: o, type: s = "button", ...c }) {
	return /* @__PURE__ */ D("button", {
		type: s,
		className: w(X.button, X[e], X[t], n && X.underline, a),
		...c,
		children: [
			r != null && /* @__PURE__ */ E("span", {
				className: X.icon,
				children: r
			}),
			o,
			i != null && /* @__PURE__ */ E("span", {
				className: X.icon,
				children: i
			})
		]
	});
}
var Z = {
	control: "_control_kwo08_1",
	line: "_line_kwo08_35",
	md: "_md_kwo08_54",
	lg: "_lg_kwo08_61",
	input: "_input_kwo08_74",
	slot: "_slot_kwo08_96"
};
// src/components/TextInput/TextInput.tsx
function di({ variant: e = "box", size: t = "md", invalid: n, leading: r, trailing: i, className: a, style: o, inputClassName: s, inputStyle: c, type: l = "text", ...u }) {
	let { invalid: d, ...f } = L({
		...u,
		invalid: n
	});
	return /* @__PURE__ */ D("div", {
		className: w(Z.control, Z[t], e !== "box" && Z[e], a),
		style: o,
		"data-invalid": d ? "" : void 0,
		"data-disabled": f.disabled ? "" : void 0,
		children: [
			r != null && /* @__PURE__ */ E("span", {
				className: Z.slot,
				children: r
			}),
			/* @__PURE__ */ E("input", {
				...u,
				...f,
				type: l,
				className: w(Z.input, s),
				style: c
			}),
			i != null && /* @__PURE__ */ E("span", {
				className: Z.slot,
				children: i
			})
		]
	});
}
var Q = {
	viewport: "_viewport_18vll_1",
	toast: "_toast_18vll_15",
	icon: "_icon_18vll_44",
	text: "_text_18vll_63",
	title: "_title_18vll_67",
	description: "_description_18vll_74"
};
// src/components/Toast/Toast.tsx
function ea() {
	let { toasts: e } = S.useToastManager();
	return e.map((e) => /* @__PURE__ */ D(S.Root, {
		toast: e,
		className: Q.toast,
		swipeDirection: "down",
		children: [(e.type === "success" || e.type === "error") && /* @__PURE__ */ E("span", {
			className: Q.icon,
			"aria-hidden": "true",
			children: e.type === "success" ? /* @__PURE__ */ E(le, {}) : /* @__PURE__ */ E(ce, {})
		}), /* @__PURE__ */ D(S.Content, {
			className: Q.text,
			children: [/* @__PURE__ */ E(S.Title, {
				className: Q.title,
				children: e.title
			}), e.description != null && /* @__PURE__ */ E(S.Description, {
				className: Q.description,
				children: e.description
			})]
		})]
	}, e.id));
}
function ta({ duration: e = 3e3, limit: t = 3, children: n }) {
	return /* @__PURE__ */ D(S.Provider, {
		timeout: e,
		limit: t,
		children: [n, /* @__PURE__ */ E(S.Portal, { children: /* @__PURE__ */ E(S.Viewport, {
			className: Q.viewport,
			children: /* @__PURE__ */ E(ea, {})
		}) })]
	});
}
function na() {
	let e = S.useToastManager();
	return l(() => ({
		show(t) {
			let n = typeof t == "object" && t && "title" in t ? t : { title: t };
			return e.add({
				title: n.title,
				description: n.description,
				type: n.type ?? "default",
				timeout: n.duration
			});
		},
		close: (t) => e.close(t)
	}), [e]);
}
var ra = {
	positioner: "_positioner_1crxz_1",
	popup: "_popup_1crxz_6"
};
// src/components/Tooltip/Tooltip.tsx
function ia({ content: e, side: t = "top", delay: n = 400, children: r }) {
	return /* @__PURE__ */ D(C.Root, { children: [/* @__PURE__ */ E(C.Trigger, {
		render: r,
		delay: n
	}), /* @__PURE__ */ E(C.Portal, { children: /* @__PURE__ */ E(C.Positioner, {
		side: t,
		sideOffset: 8,
		className: ra.positioner,
		children: /* @__PURE__ */ E(C.Popup, {
			className: ra.popup,
			children: e
		})
	}) })] });
}
var aa = C.Provider, $ = {
	bar: "_bar_254zi_1",
	sticky: "_sticky_254zi_14",
	leading: "_leading_254zi_20",
	trailing: "_trailing_254zi_21",
	title: "_title_254zi_32"
};
// src/components/TopBar/TopBar.tsx
function oa({ title: e, leading: t, trailing: n, sticky: r = !0, className: i, ...a }) {
	return /* @__PURE__ */ D("header", {
		className: w($.bar, r && $.sticky, i),
		...a,
		children: [
			/* @__PURE__ */ E("div", {
				className: $.leading,
				children: t
			}),
			e == null ? /* @__PURE__ */ E("span", {}) : /* @__PURE__ */ E("h1", {
				className: $.title,
				children: e
			}),
			/* @__PURE__ */ E("div", {
				className: $.trailing,
				children: n
			})
		]
	});
}
var sa = { root: "_root_ykads_1" };
// src/theme/ThemeProvider.tsx
function ca({ theme: e = "system", className: t, ...n }) {
	return /* @__PURE__ */ E("div", {
		"data-theme": e === "system" ? void 0 : e,
		className: [sa.root, t].filter(Boolean).join(" "),
		...n
	});
}
function la(e, t = document.documentElement) {
	e === "system" ? t.removeAttribute("data-theme") : t.setAttribute("data-theme", e);
}
// src/utils/usePrefersReducedMotion.ts
var ua = "(prefers-reduced-motion: reduce)";
function da(e) {
	let t = window.matchMedia?.(ua);
	return t?.addEventListener("change", e), () => t?.removeEventListener("change", e);
}
function eo() {
	return f(da, () => window.matchMedia?.(ua).matches ?? !1, () => !1);
}
export { ct as AlertDialog, t as AnimatedNumber, n as Badge, r as BottomCTA, ie as BottomSheet, ae as Button, se as Card, nt as Carousel, it as Checkbox, ot as Collapse, lt as ConfirmDialog, ut as Divider, en as Field, j as IconButton, tn as ListRow, nn as Menu, an as Modal, sn as Popover, cn as ProgressBar, er as Radio, dn as RadioGroup, nr as Reveal, rr as SectionHeader, ir as SegmentedControl, ar as Select, cr as Skeleton, lr as Slider, ei as Spinner, ti as Switch, ni as Table, ri as Tabs, si as Text, li as TextArea, ui as TextButton, di as TextInput, ca as ThemeProvider, ta as ToastProvider, ia as Tooltip, aa as TooltipProvider, oa as TopBar, la as applyTheme, L as useFieldControl, eo as usePrefersReducedMotion, na as useToast };

//# sourceMappingURL=index.js.map