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
function nt({ variant: e = "clear", size: t = "md", className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ E("button", {
		type: r,
		className: w(tt.button, e !== "clear" && tt[e], tt[t], n),
		...i
	});
}
var j = {
	root: "_root_4c2or_1",
	track: "_track_4c2or_6",
	slide: "_slide_4c2or_31",
	controls: "_controls_4c2or_38",
	dots: "_dots_4c2or_59",
	dot: "_dot_4c2or_59",
	status: "_status_4c2or_83"
};
// src/components/Carousel/Carousel.tsx
function rt({ "aria-label": e, children: t, slideWidth: n = "100%", gap: r = "var(--shu-space-12)", showControls: i = !0, showIndicator: a = !0, onIndexChange: c, className: l }) {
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
		className: w(j.root, l),
		style: {
			"--_slide-width": n,
			"--_gap": r
		},
		children: [
			/* @__PURE__ */ E("ul", {
				ref: p,
				className: j.track,
				tabIndex: 0,
				children: f.map((e, t) => /* @__PURE__ */ E("li", {
					className: j.slide,
					"aria-roledescription": "slide",
					"aria-label": `${t + 1} / ${f.length}`,
					children: e
				}, t))
			}),
			i && f.length > 1 && /* @__PURE__ */ D("div", {
				className: j.controls,
				children: [/* @__PURE__ */ E(nt, {
					"aria-label": "이전",
					disabled: m === 0,
					onClick: () => v(m - 1),
					children: /* @__PURE__ */ E(de, {})
				}), /* @__PURE__ */ E(nt, {
					"aria-label": "다음",
					disabled: m >= y,
					onClick: () => v(m + 1),
					children: /* @__PURE__ */ E(et, {})
				})]
			}),
			a && f.length > 1 && /* @__PURE__ */ E("div", {
				className: j.dots,
				"aria-hidden": "true",
				children: f.map((e, t) => /* @__PURE__ */ E("span", {
					className: j.dot,
					"data-active": t === m ? "" : void 0
				}, t))
			}),
			/* @__PURE__ */ E("span", {
				className: j.status,
				"aria-live": "polite",
				children: `${m + 1} / ${f.length}`
			})
		]
	});
}
// src/utils/mergeRefs.ts
function it(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
var M = {
	root: "_root_1vski_1",
	input: "_input_1vski_12",
	control: "_control_1vski_17",
	box: "_box_1vski_37",
	sm: "_sm_1vski_81",
	md: "_md_1vski_85",
	lg: "_lg_1vski_89",
	touch: "_touch_1vski_93",
	label: "_label_1vski_101"
};
// src/components/Checkbox/Checkbox.tsx
function at({ indeterminate: e = !1, size: t = "md", className: n, style: r, children: i, ref: a, ...o }) {
	let c = u(null);
	return s(() => {
		c.current && (c.current.indeterminate = e);
	}, [e]), /* @__PURE__ */ D("label", {
		className: w(M.root, t === "lg" && M.touch, n),
		style: r,
		children: [/* @__PURE__ */ D("span", {
			className: w(M.control, M[t]),
			children: [/* @__PURE__ */ E("input", {
				ref: it(c, a),
				type: "checkbox",
				className: M.input,
				...o
			}), /* @__PURE__ */ E("span", {
				className: M.box,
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
		}), i != null && /* @__PURE__ */ E("span", {
			className: M.label,
			children: i
		})]
	});
}
var ot = {
	collapse: "_collapse_pd03m_1",
	inner: "_inner_pd03m_15"
};
// src/components/Collapse/Collapse.tsx
function st({ open: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ E("div", {
		className: w(ot.collapse, t),
		"data-open": e ? "" : void 0,
		...r,
		children: /* @__PURE__ */ E("div", {
			className: ot.inner,
			inert: !e,
			children: n
		})
	});
}
var N = {
	backdrop: "_backdrop_1l13q_1",
	popup: "_popup_1l13q_12",
	title: "_title_1l13q_43",
	description: "_description_1l13q_52",
	actions: "_actions_1l13q_60"
};
// src/components/Dialog/Dialog.tsx
function ct({ open: e, onOpenChange: t, title: n, description: r, confirmLabel: i = "확인", onConfirm: a, cancelLabel: o, onCancel: s, tone: c = "primary" }) {
	return /* @__PURE__ */ E(m.Root, {
		open: e,
		onOpenChange: (e) => t(e),
		children: /* @__PURE__ */ D(m.Portal, { children: [/* @__PURE__ */ E(m.Backdrop, { className: N.backdrop }), /* @__PURE__ */ D(m.Popup, {
			className: N.popup,
			children: [
				/* @__PURE__ */ E(m.Title, {
					className: N.title,
					children: n
				}),
				r != null && /* @__PURE__ */ E(m.Description, {
					className: N.description,
					children: r
				}),
				/* @__PURE__ */ D("div", {
					className: N.actions,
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
function lt(e) {
	return /* @__PURE__ */ E(ct, { ...e });
}
function ut({ cancelLabel: e = "취소", ...t }) {
	return /* @__PURE__ */ E(ct, {
		cancelLabel: e,
		...t
	});
}
var P = {
	divider: "_divider_1e9pr_1",
	horizontal: "_horizontal_1e9pr_8",
	vertical: "_vertical_1e9pr_14",
	section: "_section_1e9pr_21"
};
// src/components/Divider/Divider.tsx
function dt({ orientation: e = "horizontal", variant: t = "line", inset: n, className: r, style: i, ...a }) {
	let o = e === "vertical";
	return /* @__PURE__ */ E("div", {
		role: "separator",
		"aria-orientation": o ? "vertical" : void 0,
		className: w(P.divider, o ? P.vertical : P.horizontal, t === "section" && !o && P.section, r),
		style: {
			...n ? { "--_inset": n } : null,
			...i
		},
		...a
	});
}
var F = {
	field: "_field_1ud8z_1",
	label: "_label_1ud8z_9",
	required: "_required_1ud8z_16",
	message: "_message_1ud8z_21",
	error: "_error_1ud8z_28"
}, 
// src/components/Field/Field.tsx
en = e(null);
function tn({ label: e, description: t, error: n, required: r = !1, disabled: i = !1, id: a, className: o, children: s, ...u }) {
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
	return /* @__PURE__ */ E(en, {
		value: _,
		children: /* @__PURE__ */ D("div", {
			className: w(F.field, o),
			...u,
			children: [
				/* @__PURE__ */ D("label", {
					htmlFor: f,
					className: F.label,
					children: [e, r && /* @__PURE__ */ E("span", {
						className: F.required,
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				s,
				g && /* @__PURE__ */ E("p", {
					id: p,
					className: w(F.message, m && F.error),
					role: m ? "alert" : void 0,
					children: h
				})
			]
		})
	});
}
var nn = e(null);
function rn({ label: e, description: t, error: n, required: r = !1, id: i, className: a, children: o, ...s }) {
	let u = c(), d = i ?? u, f = `${d}-label`, p = `${d}-message`, m = n != null && n !== !1 && n !== "", h = m ? n : t, g = h != null && h !== !1 && h !== "", _ = l(() => ({
		labelId: f,
		describedBy: g ? p : void 0,
		invalid: m
	}), [
		f,
		g,
		p,
		m
	]);
	return /* @__PURE__ */ E(nn, {
		value: _,
		children: /* @__PURE__ */ D("div", {
			role: "group",
			id: d,
			"aria-labelledby": f,
			"aria-describedby": g ? p : void 0,
			className: w(F.field, a),
			...s,
			children: [
				/* @__PURE__ */ D("span", {
					id: f,
					className: F.label,
					children: [e, r && /* @__PURE__ */ E("span", {
						className: F.required,
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				o,
				g && /* @__PURE__ */ E("p", {
					id: p,
					className: w(F.message, m && F.error),
					role: m ? "alert" : void 0,
					children: h
				})
			]
		})
	});
}
function an() {
	return a(nn);
}
function I(e) {
	let t = a(en), n = e.invalid ?? t?.invalid ?? !1;
	return {
		id: e.id ?? t?.id,
		disabled: e.disabled ?? t?.disabled,
		required: e.required ?? t?.required,
		invalid: n,
		"aria-invalid": n || void 0,
		"aria-describedby": [e["aria-describedby"], t?.describedBy].filter(Boolean).join(" ") || void 0
	};
}
var L = {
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
function on({ title: e, description: t, leading: n, trailing: r, href: a, onClick: o, chevron: s, disabled: c, className: l, ...u }) {
	let d = a != null || o != null, f = /* @__PURE__ */ D(i, { children: [
		n != null && /* @__PURE__ */ E("span", {
			className: L.leading,
			children: n
		}),
		/* @__PURE__ */ D("span", {
			className: L.text,
			children: [/* @__PURE__ */ E("span", {
				className: L.title,
				children: e
			}), t != null && /* @__PURE__ */ E("span", {
				className: L.description,
				children: t
			})]
		}),
		(r != null || (s ?? d)) && /* @__PURE__ */ D("span", {
			className: L.trailing,
			children: [r, (s ?? d) && /* @__PURE__ */ E("span", {
				className: L.chevron,
				children: /* @__PURE__ */ E(et, {})
			})]
		})
	] }), p = w(L.row, d && L.interactive, l);
	return a != null && !c ? /* @__PURE__ */ E("a", {
		...u,
		href: a,
		onClick: o,
		className: p,
		children: f
	}) : d ? /* @__PURE__ */ E("button", {
		...u,
		type: "button",
		onClick: o,
		disabled: c,
		className: p,
		children: f
	}) : /* @__PURE__ */ E("div", {
		...u,
		className: p,
		children: f
	});
}
var R = {
	positioner: "_positioner_jlt7f_1",
	popup: "_popup_jlt7f_6",
	item: "_item_jlt7f_38",
	danger: "_danger_jlt7f_60",
	groupLabel: "_groupLabel_jlt7f_64",
	separator: "_separator_jlt7f_72",
	radioItem: "_radioItem_jlt7f_78",
	radioLabel: "_radioLabel_jlt7f_83",
	indicator: "_indicator_jlt7f_87"
}, sn = {
	Root: h.Root,
	Trigger: h.Trigger,
	Content: 
	// src/components/Menu/Menu.tsx
	function({ side: e = "bottom", align: t = "start", className: n, children: r }) {
		return /* @__PURE__ */ E(h.Portal, { children: /* @__PURE__ */ E(h.Positioner, {
			side: e,
			align: t,
			sideOffset: 6,
			className: R.positioner,
			children: /* @__PURE__ */ E(h.Popup, {
				className: w(R.popup, n),
				children: r
			})
		}) });
	},
	Item: function({ tone: e = "default", className: t, ...n }) {
		return /* @__PURE__ */ E(h.Item, {
			className: w(R.item, e === "danger" && R.danger, t),
			...n
		});
	},
	RadioGroup: h.RadioGroup,
	RadioItem: function({ className: e, children: t, closeOnClick: n = !0, ...r }) {
		return /* @__PURE__ */ D(h.RadioItem, {
			closeOnClick: n,
			className: w(R.item, R.radioItem, e),
			...r,
			children: [/* @__PURE__ */ E("span", {
				className: R.radioLabel,
				children: t
			}), /* @__PURE__ */ E(h.RadioItemIndicator, {
				className: R.indicator,
				children: /* @__PURE__ */ E(le, {})
			})]
		});
	},
	Group: h.Group,
	GroupLabel: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(h.GroupLabel, {
			className: w(R.groupLabel, e),
			...t
		});
	},
	Separator: function() {
		return /* @__PURE__ */ E("div", {
			role: "separator",
			className: R.separator
		});
	}
}, z = {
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
function cn({ className: e, ...t }) {
	return /* @__PURE__ */ E("div", {
		className: w(z.footer, e),
		...t
	});
}
var ln = {
	Root: g.Root,
	Trigger: g.Trigger,
	Close: g.Close,
	Content: 
	// src/components/Modal/Modal.tsx
	function({ title: e, description: t, size: n = "md", footer: r, hideClose: i = !1, closeLabel: a = "닫기", className: o, children: s }) {
		return /* @__PURE__ */ D(g.Portal, { children: [/* @__PURE__ */ E(g.Backdrop, { className: z.backdrop }), /* @__PURE__ */ D(g.Popup, {
			className: w(z.popup, z[n], o),
			children: [
				/* @__PURE__ */ D("div", {
					className: z.header,
					children: [/* @__PURE__ */ D("div", {
						className: z.heading,
						children: [/* @__PURE__ */ E(g.Title, {
							className: z.title,
							children: e
						}), t != null && /* @__PURE__ */ E(g.Description, {
							className: z.description,
							children: t
						})]
					}), !i && /* @__PURE__ */ E(g.Close, { render: /* @__PURE__ */ E(nt, {
						"aria-label": a,
						size: "sm",
						className: z.close,
						children: /* @__PURE__ */ E(ce, {})
					}) })]
				}),
				/* @__PURE__ */ E("div", {
					className: z.body,
					children: s
				}),
				r != null && /* @__PURE__ */ E(cn, { children: r })
			]
		})] });
	}
}, un = {
	positioner: "_positioner_wl5cx_1",
	popup: "_popup_wl5cx_6",
	title: "_title_wl5cx_38"
}, dn = {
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
			className: un.positioner,
			children: /* @__PURE__ */ D(_.Popup, {
				className: w(un.popup, r),
				children: [e != null && /* @__PURE__ */ E(_.Title, {
					className: un.title,
					children: e
				}), i]
			})
		}) });
	}
}, B = {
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
function er({ value: e, min: t = 0, max: n = 100, size: r = "md", color: i = "primary", "aria-label": a, className: o }) {
	return /* @__PURE__ */ E(v.Root, {
		value: e,
		min: t,
		max: n,
		"aria-label": a,
		className: o,
		children: /* @__PURE__ */ E(v.Track, {
			className: w(B.track, B[r]),
			children: /* @__PURE__ */ E(v.Indicator, { className: w(B.indicator, i !== "primary" && B[i]) })
		})
	});
}
// src/utils/useControllableState.ts
function tr(e, t, n) {
	let [r, i] = d(t), a = e !== void 0, s = o((e) => {
		a || i(e), n?.(e);
	}, [a, n]);
	return [a ? e : r, s];
}
var V = {
	group: "_group_qtmk6_1",
	horizontal: "_horizontal_qtmk6_10",
	root: "_root_qtmk6_15",
	input: "_input_qtmk6_26",
	control: "_control_qtmk6_31",
	circle: "_circle_qtmk6_51",
	touch: "_touch_qtmk6_88",
	touchGroup: "_touchGroup_qtmk6_97",
	label: "_label_qtmk6_101"
}, 
// src/components/Radio/Radio.tsx
nr = e(null);
function rr({ value: e, defaultValue: t, onValueChange: n, name: r, disabled: i = !1, orientation: a = "vertical", size: o = "md", className: s, ...u }) {
	let d = c(), [f, p] = tr(e, t, n), m = r ?? d, h = l(() => ({
		name: m,
		value: f,
		disabled: i,
		size: o,
		select: p
	}), [
		m,
		f,
		i,
		o,
		p
	]);
	return /* @__PURE__ */ E(nr, {
		value: h,
		children: /* @__PURE__ */ E("div", {
			role: "radiogroup",
			"aria-orientation": a,
			"aria-disabled": i || void 0,
			className: w(V.group, a === "horizontal" && V.horizontal, o === "lg" && V.touchGroup, s),
			...u
		})
	});
}
function ir({ value: e, size: t, className: n, style: r, children: i, onChange: o, ...s }) {
	let c = a(nr), l = (c?.size ?? t ?? "md") === "lg", u = c ? {
		name: c.name,
		checked: c.value === e,
		disabled: c.disabled || s.disabled
	} : null;
	return /* @__PURE__ */ D("label", {
		className: w(V.root, l && V.touch, n),
		style: r,
		children: [/* @__PURE__ */ D("span", {
			className: V.control,
			children: [/* @__PURE__ */ E("input", {
				...s,
				...u,
				type: "radio",
				value: e,
				className: V.input,
				onChange: (t) => {
					o?.(t), t.target.checked && c?.select(e);
				}
			}), /* @__PURE__ */ E("span", { className: V.circle })]
		}), i != null && /* @__PURE__ */ E("span", {
			className: V.label,
			children: i
		})]
	});
}
var ar = { reveal: "_reveal_r8vcj_1" };
// src/components/Reveal/Reveal.tsx
function or({ delay: e = 0, distance: t, repeat: n = !1, className: r, style: i, ...a }) {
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
		className: w(ar.reveal, r),
		"data-hidden": c ? void 0 : "",
		style: {
			...f,
			...i
		},
		...a
	});
}
var H = {
	header: "_header_1wjyw_1",
	text: "_text_1wjyw_9",
	title: "_title_1wjyw_14",
	description: "_description_1wjyw_23",
	action: "_action_1wjyw_30"
};
// src/components/SectionHeader/SectionHeader.tsx
function sr({ title: e, description: t, action: n, as: r = "h2", className: i }) {
	return /* @__PURE__ */ D("div", {
		className: w(H.header, i),
		children: [/* @__PURE__ */ D("div", {
			className: H.text,
			children: [/* @__PURE__ */ E(r, {
				className: H.title,
				children: e
			}), t != null && /* @__PURE__ */ E("p", {
				className: H.description,
				children: t
			})]
		}), n != null && /* @__PURE__ */ E("div", {
			className: H.action,
			children: n
		})]
	});
}
var U = {
	root: "_root_1a1ph_1",
	fullWidth: "_fullWidth_1a1ph_10",
	segment: "_segment_1a1ph_13",
	input: "_input_1a1ph_29",
	sm: "_sm_1a1ph_53",
	md: "_md_1a1ph_60",
	lg: "_lg_1a1ph_67"
};
// src/components/SegmentedControl/SegmentedControl.tsx
function cr({ items: e, value: t, defaultValue: n, onValueChange: r, size: i = "md", fullWidth: a = !1, name: o, disabled: s = !1, className: l, ...u }) {
	let d = c(), [f, p] = tr(t, n ?? e[0]?.value, r);
	return /* @__PURE__ */ E("div", {
		role: "radiogroup",
		className: w(U.root, U[i], a && U.fullWidth, l),
		...u,
		children: e.map((e) => /* @__PURE__ */ D("label", {
			className: U.segment,
			children: [/* @__PURE__ */ E("input", {
				type: "radio",
				className: U.input,
				name: o ?? d,
				value: e.value,
				checked: f === e.value,
				disabled: s || e.disabled,
				onChange: () => p(e.value)
			}), e.label]
		}, e.value))
	});
}
var W = {
	trigger: "_trigger_1spo2_1",
	sm: "_sm_1spo2_47",
	md: "_md_1spo2_56",
	lg: "_lg_1spo2_63",
	value: "_value_1spo2_71",
	icon: "_icon_1spo2_80",
	positioner: "_positioner_1spo2_92",
	popup: "_popup_1spo2_97",
	item: "_item_1spo2_129",
	indicator: "_indicator_1spo2_158"
};
// src/components/Select/Select.tsx
function lr({ items: e, value: t, defaultValue: n, onValueChange: r, placeholder: i = "선택", size: a = "md", invalid: o, name: s, onBlur: c, className: l, "aria-label": u, ...d }) {
	let f = I({
		...d,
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
		disabled: f.disabled,
		required: f.required,
		children: [/* @__PURE__ */ D(y.Trigger, {
			id: f.id,
			"aria-label": u,
			"aria-invalid": f["aria-invalid"],
			"aria-describedby": f["aria-describedby"],
			"data-invalid": f.invalid ? "" : void 0,
			onBlur: c,
			className: w(W.trigger, W[a], l),
			children: [/* @__PURE__ */ E(y.Value, {
				className: W.value,
				placeholder: i
			}), /* @__PURE__ */ E(y.Icon, {
				className: W.icon,
				children: /* @__PURE__ */ E(ue, {})
			})]
		}), /* @__PURE__ */ E(y.Portal, { children: /* @__PURE__ */ E(y.Positioner, {
			alignItemWithTrigger: !1,
			sideOffset: 6,
			className: W.positioner,
			children: /* @__PURE__ */ E(y.Popup, {
				className: W.popup,
				children: /* @__PURE__ */ E(y.List, { children: e.map((e) => /* @__PURE__ */ D(y.Item, {
					value: e.value,
					disabled: e.disabled,
					className: W.item,
					children: [/* @__PURE__ */ E(y.ItemText, { children: e.label }), /* @__PURE__ */ E(y.ItemIndicator, {
						className: W.indicator,
						children: /* @__PURE__ */ E(le, {})
					})]
				}, e.value)) })
			})
		}) })]
	});
}
var ur = {
	skeleton: "_skeleton_1uwv1_1",
	shimmer: "_shimmer_1uwv1_37",
	text: "_text_1uwv1_24",
	circle: "_circle_1uwv1_29"
}, 
// src/components/Skeleton/Skeleton.tsx
dr = (e) => typeof e == "number" ? `${e}px` : e;
function ei({ variant: e = "rect", width: t, height: n, radius: r, className: i, style: a, ...o }) {
	let s = e === "circle" ? t ?? n : void 0, c = {
		"--_width": dr(s ?? t),
		"--_height": dr(s ?? n),
		"--_radius": dr(r)
	};
	return /* @__PURE__ */ E("span", {
		"aria-hidden": "true",
		className: w(ur.skeleton, e === "text" && ur.text, e === "circle" && ur.circle, i),
		style: {
			...c,
			...a
		},
		...o
	});
}
var G = {
	root: "_root_1i5e5_1",
	control: "_control_1i5e5_5",
	track: "_track_1i5e5_20",
	indicator: "_indicator_1i5e5_28",
	thumb: "_thumb_1i5e5_33"
};
// src/components/Slider/Slider.tsx
function ti({ value: e, defaultValue: t, onValueChange: n, onValueCommitted: r, min: i = 0, max: a = 100, step: o = 1, disabled: s, name: c, "aria-label": l, "aria-labelledby": u, "aria-describedby": d, id: f, className: p }) {
	let m = an();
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
		className: w(G.root, p),
		children: /* @__PURE__ */ E(b.Control, {
			className: G.control,
			children: /* @__PURE__ */ D(b.Track, {
				className: G.track,
				children: [/* @__PURE__ */ E(b.Indicator, { className: G.indicator }), /* @__PURE__ */ E(b.Thumb, {
					id: f,
					className: G.thumb,
					"aria-label": l,
					"aria-labelledby": u ?? (l ? void 0 : m?.labelId),
					"aria-describedby": [d, m?.describedBy].filter(Boolean).join(" ") || void 0
				})]
			})
		})
	});
}
var ni = {
	spinner: "_spinner_dahp3_1",
	spin: "_spin_dahp3_1",
	label: "_label_dahp3_13"
}, 
// src/components/Spinner/Spinner.tsx
ri = {
	sm: "1rem",
	md: "1.5rem",
	lg: "2rem"
};
function ii({ size: e = "md", label: t = "불러오는 중", className: n, style: r, ...i }) {
	return /* @__PURE__ */ D("span", {
		role: t ? "status" : void 0,
		className: n,
		style: {
			"--_size": ri[e],
			...r
		},
		...i,
		children: [/* @__PURE__ */ E("span", {
			"aria-hidden": "true",
			className: ni.spinner
		}), t && /* @__PURE__ */ E("span", {
			className: ni.label,
			children: t
		})]
	});
}
var K = {
	root: "_root_glyyi_1",
	input: "_input_glyyi_12",
	control: "_control_glyyi_17",
	track: "_track_glyyi_35",
	sm: "_sm_glyyi_76",
	md: "_md_glyyi_81",
	lg: "_lg_glyyi_86",
	touch: "_touch_glyyi_91",
	label: "_label_glyyi_102"
};
// src/components/Switch/Switch.tsx
function ai({ size: e = "md", className: t, style: n, children: r, ...i }) {
	return /* @__PURE__ */ D("label", {
		className: w(K.root, e === "lg" && K.touch, t),
		style: n,
		children: [/* @__PURE__ */ D("span", {
			className: w(K.control, K[e]),
			children: [/* @__PURE__ */ E("input", {
				type: "checkbox",
				role: "switch",
				className: K.input,
				...i
			}), /* @__PURE__ */ E("span", { className: K.track })]
		}), r != null && /* @__PURE__ */ E("span", {
			className: K.label,
			children: r
		})]
	});
}
var q = {
	scroll: "_scroll_1jbri_1",
	table: "_table_1jbri_6",
	interactive: "_interactive_1jbri_48",
	compact: "_compact_1jbri_58"
};
// src/components/Table/Table.tsx
function oi({ density: e = "normal", interactive: t = !1, className: n, ...r }) {
	return /* @__PURE__ */ E("div", {
		className: q.scroll,
		children: /* @__PURE__ */ E("table", {
			className: w(q.table, e === "compact" && q.compact, t && q.interactive, n),
			...r
		})
	});
}
var J = {
	list: "_list_14vnd_1",
	line: "_line_14vnd_8",
	chip: "_chip_14vnd_13",
	tab: "_tab_14vnd_16",
	fullWidth: "_fullWidth_14vnd_40",
	indicator: "_indicator_14vnd_79",
	panel: "_panel_14vnd_95"
}, si = {
	Root: x.Root,
	List: 
	// src/components/Tabs/Tabs.tsx
	function({ fullWidth: e = !1, variant: t = "line", className: n, children: r, ...i }) {
		return /* @__PURE__ */ D(x.List, {
			className: w(J.list, J[t], e && J.fullWidth, n),
			...i,
			children: [r, t === "line" && /* @__PURE__ */ E(x.Indicator, { className: J.indicator })]
		});
	},
	Tab: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(x.Tab, {
			className: w(J.tab, e),
			...t
		});
	},
	Panel: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(x.Panel, {
			className: w(J.panel, e),
			...t
		});
	}
}, ci = {
	text: "_text_1ftrm_1",
	truncate: "_truncate_1ftrm_11",
	clamp: "_clamp_1ftrm_17"
}, 
// src/components/Text/Text.tsx
li = {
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
}, ui = /* @__PURE__ */ new Set([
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
function di({ as: e = "span", level: t = "t5", weight: n = "regular", color: r = "normal", truncate: i = !1, lineClamp: a, className: o, style: s, ...c }) {
	let l = {
		"--_size": `var(--shu-typo-${t}-size)`,
		"--_line-height": `var(--shu-typo-${t}-line-height)`,
		"--_weight": `var(--shu-font-weight-${n})`,
		"--_color": li[r],
		...ui.has(t) ? { "--_tracking": "var(--shu-tracking-tight)" } : null,
		...a ? { "--_lines": a } : null
	};
	return /* @__PURE__ */ E(e, {
		className: w(ci.text, i && ci.truncate, a ? ci.clamp : null, o),
		style: {
			...l,
			...s
		},
		...c
	});
}
var Y = {
	control: "_control_2uz0x_1",
	lg: "_lg_2uz0x_38",
	textarea: "_textarea_2uz0x_45",
	autoGrow: "_autoGrow_2uz0x_68"
};
// src/components/TextArea/TextArea.tsx
function ea({ invalid: e, autoGrow: t = !1, size: n = "md", rows: r = 3, className: i, style: a, ...o }) {
	let { invalid: s, ...c } = I({
		...o,
		invalid: e
	});
	return /* @__PURE__ */ E("div", {
		className: w(Y.control, n === "lg" && Y.lg, i),
		style: a,
		"data-invalid": s ? "" : void 0,
		"data-disabled": c.disabled ? "" : void 0,
		children: /* @__PURE__ */ E("textarea", {
			...o,
			...c,
			rows: r,
			className: w(Y.textarea, t && Y.autoGrow),
			style: t ? { "--_rows": r } : void 0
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
function ta({ color: e = "primary", size: t = "md", underline: n = !1, leading: r, trailing: i, className: a, children: o, type: s = "button", ...c }) {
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
	control: "_control_35blh_1",
	line: "_line_35blh_35",
	sm: "_sm_35blh_54",
	md: "_md_35blh_63",
	lg: "_lg_35blh_70",
	input: "_input_35blh_84",
	slot: "_slot_35blh_106"
};
// src/components/TextInput/TextInput.tsx
function na({ variant: e = "box", size: t = "md", invalid: n, leading: r, trailing: i, className: a, style: o, inputClassName: s, inputStyle: c, type: l = "text", ...u }) {
	let { invalid: d, ...f } = I({
		...u,
		invalid: n
	});
	return /* @__PURE__ */ D("div", {
		className: w(Z.control, Z[t], e !== "box" && Z[e], a),
		style: o,
		"data-invalid": d ? "" : void 0,
		"data-disabled": f.disabled ? "" : void 0,
		onMouseDown: (e) => {
			e.target.closest("input, button, a") || (e.preventDefault(), e.currentTarget.querySelector("input")?.focus());
		},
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
	viewport: "_viewport_1pynq_1",
	toast: "_toast_1pynq_15",
	icon: "_icon_1pynq_44",
	text: "_text_1pynq_63",
	title: "_title_1pynq_67",
	description: "_description_1pynq_74",
	action: "_action_1pynq_81"
};
// src/components/Toast/Toast.tsx
function ra() {
	let { toasts: e, close: t } = S.useToastManager();
	return e.map((e) => /* @__PURE__ */ D(S.Root, {
		toast: e,
		className: Q.toast,
		swipeDirection: "down",
		children: [
			(e.type === "success" || e.type === "error") && /* @__PURE__ */ E("span", {
				className: Q.icon,
				"aria-hidden": "true",
				children: e.type === "success" ? /* @__PURE__ */ E(le, {}) : /* @__PURE__ */ E(ce, {})
			}),
			/* @__PURE__ */ D(S.Content, {
				className: Q.text,
				children: [/* @__PURE__ */ E(S.Title, {
					className: Q.title,
					children: e.title
				}), e.description != null && /* @__PURE__ */ E(S.Description, {
					className: Q.description,
					children: e.description
				})]
			}),
			e.actionProps && /* @__PURE__ */ E(S.Action, {
				className: Q.action,
				onClick: () => t(e.id),
				children: e.actionProps.children
			})
		]
	}, e.id));
}
function ia({ duration: e = 3e3, limit: t = 3, children: n }) {
	return /* @__PURE__ */ D(S.Provider, {
		timeout: e,
		limit: t,
		children: [n, /* @__PURE__ */ E(S.Portal, { children: /* @__PURE__ */ E(S.Viewport, {
			className: Q.viewport,
			children: /* @__PURE__ */ E(ra, {})
		}) })]
	});
}
function aa() {
	let e = S.useToastManager();
	return l(() => ({
		show(t) {
			let n = typeof t == "object" && t && "title" in t ? t : { title: t };
			return e.add({
				title: n.title,
				description: n.description,
				type: n.type ?? "default",
				timeout: n.duration,
				actionProps: n.action && {
					children: n.action.label,
					onClick: n.action.onClick
				}
			});
		},
		close: (t) => e.close(t)
	}), [e]);
}
var oa = {
	positioner: "_positioner_1crxz_1",
	popup: "_popup_1crxz_6"
};
// src/components/Tooltip/Tooltip.tsx
function sa({ content: e, side: t = "top", delay: n = 400, children: r }) {
	return /* @__PURE__ */ D(C.Root, { children: [/* @__PURE__ */ E(C.Trigger, {
		render: r,
		delay: n
	}), /* @__PURE__ */ E(C.Portal, { children: /* @__PURE__ */ E(C.Positioner, {
		side: t,
		sideOffset: 8,
		className: oa.positioner,
		children: /* @__PURE__ */ E(C.Popup, {
			className: oa.popup,
			children: e
		})
	}) })] });
}
var ca = C.Provider, $ = {
	bar: "_bar_254zi_1",
	sticky: "_sticky_254zi_14",
	leading: "_leading_254zi_20",
	trailing: "_trailing_254zi_21",
	title: "_title_254zi_32"
};
// src/components/TopBar/TopBar.tsx
function la({ title: e, leading: t, trailing: n, sticky: r = !0, className: i, ...a }) {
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
var ua = { root: "_root_ykads_1" };
// src/theme/ThemeProvider.tsx
function da({ theme: e = "system", className: t, ...n }) {
	return /* @__PURE__ */ E("div", {
		"data-theme": e === "system" ? void 0 : e,
		className: [ua.root, t].filter(Boolean).join(" "),
		...n
	});
}
function eo(e, t = document.documentElement) {
	e === "system" ? t.removeAttribute("data-theme") : t.setAttribute("data-theme", e);
}
// src/utils/usePrefersReducedMotion.ts
var to = "(prefers-reduced-motion: reduce)";
function no(e) {
	let t = window.matchMedia?.(to);
	return t?.addEventListener("change", e), () => t?.removeEventListener("change", e);
}
function ro() {
	return f(no, () => window.matchMedia?.(to).matches ?? !1, () => !1);
}
export { lt as AlertDialog, t as AnimatedNumber, n as Badge, r as BottomCTA, ie as BottomSheet, ae as Button, se as Card, rt as Carousel, at as Checkbox, st as Collapse, ut as ConfirmDialog, dt as Divider, tn as Field, rn as FieldGroup, nt as IconButton, on as ListRow, sn as Menu, ln as Modal, dn as Popover, er as ProgressBar, ir as Radio, rr as RadioGroup, or as Reveal, sr as SectionHeader, cr as SegmentedControl, lr as Select, ei as Skeleton, ti as Slider, ii as Spinner, ai as Switch, oi as Table, si as Tabs, di as Text, ea as TextArea, ta as TextButton, na as TextInput, da as ThemeProvider, ia as ToastProvider, sa as Tooltip, ca as TooltipProvider, la as TopBar, eo as applyTheme, I as useFieldControl, an as useFieldGroup, ro as usePrefersReducedMotion, aa as useToast };

//# sourceMappingURL=index.js.map