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
	badge: "_badge_6qak9_1",
	sm: "_sm_6qak9_14",
	md: "_md_6qak9_21",
	lg: "_lg_6qak9_27"
};
function n({ variant: e = "weak", color: t = "blue", size: n = "md", className: r, style: i, ...a }) {
	return /* @__PURE__ */ E("span", {
		className: w(te.badge, te[n], r),
		style: {
			...t === "grey" ? e === "weak" ? {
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
			},
			...i
		},
		...a
	});
}
var ne = {
	cta: "_cta_ffz0p_1",
	fixed: "_fixed_ffz0p_13",
	spacer: "_spacer_ffz0p_31"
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
	backdrop: "_backdrop_o01qk_1",
	viewport: "_viewport_o01qk_18",
	popup: "_popup_o01qk_28",
	handle: "_handle_o01qk_58",
	content: "_content_o01qk_67",
	header: "_header_o01qk_74",
	title: "_title_o01qk_78",
	description: "_description_o01qk_86",
	body: "_body_o01qk_93",
	footer: "_footer_o01qk_103"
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
	button: "_button_km02y_1",
	fullWidth: "_fullWidth_km02y_65",
	sm: "_sm_km02y_70",
	md: "_md_km02y_78",
	lg: "_lg_km02y_86",
	xl: "_xl_km02y_93",
	fill: "_fill_km02y_101",
	primary: "_primary_km02y_101",
	neutral: "_neutral_km02y_106",
	danger: "_danger_km02y_111",
	weak: "_weak_km02y_116",
	label: "_label_km02y_131",
	icon: "_icon_km02y_136",
	spinner: "_spinner_km02y_146",
	spin: "_spin_km02y_146"
};
// src/components/Button/Button.tsx
function ae({ variant: e = "fill", color: t = "primary", size: n = "lg", fullWidth: r = !1, loading: i = !1, leading: a, trailing: o, className: s, children: c, type: l = "button", disabled: u, onClick: d, ...f }) {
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
		"aria-disabled": i || void 0,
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
}, oe = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M5 5l10 10M15 5L5 15" })
}), se = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M4 10.5l4 4 8-8.5" })
}), ce = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M5 7.5l5 5 5-5" })
}), le = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M12.5 5l-5 5 5 5" })
}), ue = (e) => /* @__PURE__ */ E("svg", {
	...A,
	...e,
	children: /* @__PURE__ */ E("path", { d: "M7.5 5l5 5-5 5" })
}), j = {
	button: "_button_135tx_1",
	fill: "_fill_135tx_51",
	border: "_border_135tx_55",
	sm: "_sm_135tx_59",
	md: "_md_135tx_64",
	lg: "_lg_135tx_69"
};
// src/components/IconButton/IconButton.tsx
function M({ variant: e = "clear", size: t = "md", className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ E("button", {
		type: r,
		className: w(j.button, e !== "clear" && j[e], j[t], n),
		...i
	});
}
var N = {
	root: "_root_2bjeh_1",
	track: "_track_2bjeh_6",
	slide: "_slide_2bjeh_31",
	controls: "_controls_2bjeh_38",
	hidden: "_hidden_2bjeh_59",
	dots: "_dots_2bjeh_63",
	dot: "_dot_2bjeh_63",
	status: "_status_2bjeh_87"
};
// src/components/Carousel/Carousel.tsx
function de({ "aria-label": e, children: t, slideWidth: n = "100%", gap: r = "var(--shu-space-12)", showControls: i = !0, showIndicator: a = !0, onIndexChange: c, className: l }) {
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
		className: w(N.root, l),
		style: {
			"--_slide-width": n,
			"--_gap": r
		},
		children: [
			/* @__PURE__ */ E("ul", {
				ref: p,
				className: N.track,
				tabIndex: 0,
				children: f.map((e, t) => /* @__PURE__ */ E("li", {
					className: N.slide,
					"aria-roledescription": "slide",
					"aria-label": `${t + 1} / ${f.length}`,
					children: e
				}, t))
			}),
			i && f.length > 1 && /* @__PURE__ */ D("div", {
				className: N.controls,
				children: [/* @__PURE__ */ E(M, {
					"aria-label": "이전",
					className: w(m === 0 && N.hidden),
					onClick: () => v(m - 1),
					children: /* @__PURE__ */ E(le, {})
				}), /* @__PURE__ */ E(M, {
					"aria-label": "다음",
					className: w(m >= y && N.hidden),
					onClick: () => v(m + 1),
					children: /* @__PURE__ */ E(ue, {})
				})]
			}),
			a && f.length > 1 && /* @__PURE__ */ E("div", {
				className: N.dots,
				"aria-hidden": "true",
				children: f.map((e, t) => /* @__PURE__ */ E("span", {
					className: N.dot,
					"data-active": t === m ? "" : void 0
				}, t))
			}),
			/* @__PURE__ */ E("span", {
				className: N.status,
				"aria-live": "polite",
				children: `${m + 1} / ${f.length}`
			})
		]
	});
}
// src/utils/mergeRefs.ts
function et(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
var P = {
	root: "_root_16vj5_1",
	input: "_input_16vj5_12",
	control: "_control_16vj5_17",
	box: "_box_16vj5_37",
	sm: "_sm_16vj5_81",
	md: "_md_16vj5_85"
};
// src/components/Checkbox/Checkbox.tsx
function tt({ indeterminate: e = !1, size: t = "md", className: n, style: r, children: i, ref: a, ...o }) {
	let c = u(null);
	return s(() => {
		c.current && (c.current.indeterminate = e);
	}, [e]), /* @__PURE__ */ D("label", {
		className: w(P.root, n),
		style: r,
		children: [/* @__PURE__ */ D("span", {
			className: w(P.control, P[t]),
			children: [/* @__PURE__ */ E("input", {
				ref: et(c, a),
				type: "checkbox",
				className: P.input,
				...o
			}), /* @__PURE__ */ E("span", {
				className: P.box,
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
var nt = {
	collapse: "_collapse_pd03m_1",
	inner: "_inner_pd03m_15"
};
// src/components/Collapse/Collapse.tsx
function rt({ open: e, className: t, children: n, ...r }) {
	return /* @__PURE__ */ E("div", {
		className: w(nt.collapse, t),
		"data-open": e ? "" : void 0,
		...r,
		children: /* @__PURE__ */ E("div", {
			className: nt.inner,
			inert: !e,
			children: n
		})
	});
}
var F = {
	backdrop: "_backdrop_vfsxz_1",
	popup: "_popup_vfsxz_12",
	title: "_title_vfsxz_41",
	description: "_description_vfsxz_49",
	actions: "_actions_vfsxz_57"
};
// src/components/Dialog/Dialog.tsx
function it({ open: e, onOpenChange: t, title: n, description: r, confirmLabel: i = "확인", onConfirm: a, cancelLabel: o, onCancel: s, tone: c = "primary" }) {
	return /* @__PURE__ */ E(m.Root, {
		open: e,
		onOpenChange: (e) => t(e),
		children: /* @__PURE__ */ D(m.Portal, { children: [/* @__PURE__ */ E(m.Backdrop, { className: F.backdrop }), /* @__PURE__ */ D(m.Popup, {
			className: F.popup,
			children: [
				/* @__PURE__ */ E(m.Title, {
					className: F.title,
					children: n
				}),
				r != null && /* @__PURE__ */ E(m.Description, {
					className: F.description,
					children: r
				}),
				/* @__PURE__ */ D("div", {
					className: F.actions,
					children: [o != null && /* @__PURE__ */ E(m.Close, {
						render: /* @__PURE__ */ E(ae, {
							variant: "weak",
							color: "neutral"
						}),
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
function at(e) {
	return /* @__PURE__ */ E(it, { ...e });
}
function ot({ cancelLabel: e = "취소", ...t }) {
	return /* @__PURE__ */ E(it, {
		cancelLabel: e,
		...t
	});
}
var I = {
	divider: "_divider_1h4rh_1",
	horizontal: "_horizontal_1h4rh_8",
	vertical: "_vertical_1h4rh_14",
	section: "_section_1h4rh_21"
};
// src/components/Divider/Divider.tsx
function st({ orientation: e = "horizontal", variant: t = "line", inset: n, className: r, style: i, ...a }) {
	let o = e === "vertical";
	return /* @__PURE__ */ E("div", {
		role: "separator",
		"aria-orientation": o ? "vertical" : void 0,
		className: w(I.divider, o ? I.vertical : I.horizontal, t === "section" && !o && I.section, r),
		style: {
			...n ? { "--_inset": n } : null,
			...i
		},
		...a
	});
}
var L = {
	field: "_field_ngymk_1",
	label: "_label_ngymk_9",
	required: "_required_ngymk_16",
	message: "_message_ngymk_21",
	error: "_error_ngymk_28"
}, 
// src/components/Field/Field.tsx
ct = e(null);
function lt({ label: e, description: t, error: n, required: r = !1, disabled: i = !1, id: a, className: o, children: s, ...u }) {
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
	return /* @__PURE__ */ E(ct, {
		value: _,
		children: /* @__PURE__ */ D("div", {
			className: w(L.field, o),
			...u,
			children: [
				/* @__PURE__ */ D("label", {
					htmlFor: f,
					className: L.label,
					children: [e, r && /* @__PURE__ */ E("span", {
						className: L.required,
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				s,
				g && /* @__PURE__ */ E("p", {
					id: p,
					className: w(L.message, m && L.error),
					role: m ? "alert" : void 0,
					children: h
				})
			]
		})
	});
}
function R(e) {
	let t = a(ct), n = e.invalid ?? t?.invalid ?? !1;
	return {
		id: e.id ?? t?.id,
		disabled: e.disabled ?? t?.disabled,
		required: e.required ?? t?.required,
		invalid: n,
		"aria-invalid": n || void 0,
		"aria-describedby": [e["aria-describedby"], t?.describedBy].filter(Boolean).join(" ") || void 0
	};
}
var z = {
	row: "_row_bln4e_1",
	interactive: "_interactive_bln4e_18",
	leading: "_leading_bln4e_51",
	trailing: "_trailing_bln4e_52",
	text: "_text_bln4e_65",
	title: "_title_bln4e_73",
	description: "_description_bln4e_80",
	chevron: "_chevron_bln4e_86"
};
// src/components/ListRow/ListRow.tsx
function ut({ title: e, description: t, leading: n, trailing: r, href: a, onClick: o, chevron: s, disabled: c, className: l }) {
	let u = a != null || o != null, d = /* @__PURE__ */ D(i, { children: [
		n != null && /* @__PURE__ */ E("span", {
			className: z.leading,
			children: n
		}),
		/* @__PURE__ */ D("span", {
			className: z.text,
			children: [/* @__PURE__ */ E("span", {
				className: z.title,
				children: e
			}), t != null && /* @__PURE__ */ E("span", {
				className: z.description,
				children: t
			})]
		}),
		(r != null || (s ?? u)) && /* @__PURE__ */ D("span", {
			className: z.trailing,
			children: [r, (s ?? u) && /* @__PURE__ */ E("span", {
				className: z.chevron,
				children: /* @__PURE__ */ E(ue, {})
			})]
		})
	] }), f = w(z.row, u && z.interactive, l);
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
var B = {
	positioner: "_positioner_v373j_1",
	popup: "_popup_v373j_6",
	item: "_item_v373j_38",
	danger: "_danger_v373j_60",
	groupLabel: "_groupLabel_v373j_64",
	separator: "_separator_v373j_72"
}, dt = {
	Root: h.Root,
	Trigger: h.Trigger,
	Content: 
	// src/components/Menu/Menu.tsx
	function({ side: e = "bottom", align: t = "start", className: n, children: r }) {
		return /* @__PURE__ */ E(h.Portal, { children: /* @__PURE__ */ E(h.Positioner, {
			side: e,
			align: t,
			sideOffset: 6,
			className: B.positioner,
			children: /* @__PURE__ */ E(h.Popup, {
				className: w(B.popup, n),
				children: r
			})
		}) });
	},
	Item: function({ tone: e = "default", className: t, ...n }) {
		return /* @__PURE__ */ E(h.Item, {
			className: w(B.item, e === "danger" && B.danger, t),
			...n
		});
	},
	Group: h.Group,
	GroupLabel: function({ className: e, ...t }) {
		return /* @__PURE__ */ E(h.GroupLabel, {
			className: w(B.groupLabel, e),
			...t
		});
	},
	Separator: function() {
		return /* @__PURE__ */ E("div", {
			role: "separator",
			className: B.separator
		});
	}
}, V = {
	backdrop: "_backdrop_scxti_1",
	popup: "_popup_scxti_12",
	sm: "_sm_scxti_45",
	md: "_md_scxti_49",
	lg: "_lg_scxti_53",
	header: "_header_scxti_57",
	heading: "_heading_scxti_64",
	title: "_title_scxti_69",
	description: "_description_scxti_77",
	close: "_close_scxti_84",
	body: "_body_scxti_88",
	footer: "_footer_scxti_97"
};
function en({ className: e, ...t }) {
	return /* @__PURE__ */ E("div", {
		className: w(V.footer, e),
		...t
	});
}
var tn = {
	Root: g.Root,
	Trigger: g.Trigger,
	Close: g.Close,
	Content: 
	// src/components/Modal/Modal.tsx
	function({ title: e, description: t, size: n = "md", footer: r, hideClose: i = !1, closeLabel: a = "닫기", className: o, children: s }) {
		return /* @__PURE__ */ D(g.Portal, { children: [/* @__PURE__ */ E(g.Backdrop, { className: V.backdrop }), /* @__PURE__ */ D(g.Popup, {
			className: w(V.popup, V[n], o),
			children: [
				/* @__PURE__ */ D("div", {
					className: V.header,
					children: [/* @__PURE__ */ D("div", {
						className: V.heading,
						children: [/* @__PURE__ */ E(g.Title, {
							className: V.title,
							children: e
						}), t != null && /* @__PURE__ */ E(g.Description, {
							className: V.description,
							children: t
						})]
					}), !i && /* @__PURE__ */ E(g.Close, { render: /* @__PURE__ */ E(M, {
						"aria-label": a,
						size: "sm",
						className: V.close,
						children: /* @__PURE__ */ E(oe, {})
					}) })]
				}),
				/* @__PURE__ */ E("div", {
					className: V.body,
					children: s
				}),
				r != null && /* @__PURE__ */ E(en, { children: r })
			]
		})] });
	}
}, nn = {
	positioner: "_positioner_1yr1v_1",
	popup: "_popup_1yr1v_6",
	title: "_title_1yr1v_38"
}, rn = {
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
			className: nn.positioner,
			children: /* @__PURE__ */ D(_.Popup, {
				className: w(nn.popup, r),
				children: [e != null && /* @__PURE__ */ E(_.Title, {
					className: nn.title,
					children: e
				}), i]
			})
		}) });
	}
}, H = {
	track: "_track_16lqo_1",
	indicator: "_indicator_16lqo_10",
	sweep: "_sweep_16lqo_50",
	pulse: "_pulse_16lqo_50",
	sm: "_sm_16lqo_30",
	md: "_md_16lqo_34"
};
// src/components/ProgressBar/ProgressBar.tsx
function an({ value: e, min: t = 0, max: n = 100, size: r = "md", "aria-label": i, className: a }) {
	return /* @__PURE__ */ E(v.Root, {
		value: e,
		min: t,
		max: n,
		"aria-label": i,
		className: a,
		children: /* @__PURE__ */ E(v.Track, {
			className: w(H.track, H[r]),
			children: /* @__PURE__ */ E(v.Indicator, { className: H.indicator })
		})
	});
}
// src/utils/useControllableState.ts
function on(e, t, n) {
	let [r, i] = d(t), a = e !== void 0, s = o((e) => {
		a || i(e), n?.(e);
	}, [a, n]);
	return [a ? e : r, s];
}
var U = {
	group: "_group_5f9dk_1",
	horizontal: "_horizontal_5f9dk_10",
	root: "_root_5f9dk_15",
	input: "_input_5f9dk_26",
	control: "_control_5f9dk_31",
	circle: "_circle_5f9dk_51"
}, 
// src/components/Radio/Radio.tsx
sn = e(null);
function cn({ value: e, defaultValue: t, onValueChange: n, name: r, disabled: i = !1, orientation: a = "vertical", className: o, ...s }) {
	let u = c(), [d, f] = on(e, t, n), p = r ?? u, m = l(() => ({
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
	return /* @__PURE__ */ E(sn, {
		value: m,
		children: /* @__PURE__ */ E("div", {
			role: "radiogroup",
			"aria-orientation": a,
			"aria-disabled": i || void 0,
			className: w(U.group, a === "horizontal" && U.horizontal, o),
			...s
		})
	});
}
function ln({ value: e, className: t, style: n, children: r, onChange: i, ...o }) {
	let s = a(sn), c = s ? {
		name: s.name,
		checked: s.value === e,
		disabled: s.disabled || o.disabled
	} : null;
	return /* @__PURE__ */ D("label", {
		className: w(U.root, t),
		style: n,
		children: [/* @__PURE__ */ D("span", {
			className: U.control,
			children: [/* @__PURE__ */ E("input", {
				...o,
				...c,
				type: "radio",
				value: e,
				className: U.input,
				onChange: (t) => {
					i?.(t), t.target.checked && s?.select(e);
				}
			}), /* @__PURE__ */ E("span", { className: U.circle })]
		}), r != null && /* @__PURE__ */ E("span", { children: r })]
	});
}
var un = { reveal: "_reveal_r8vcj_1" };
// src/components/Reveal/Reveal.tsx
function dn({ delay: e = 0, distance: t, repeat: n = !1, className: r, style: i, ...a }) {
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
		className: w(un.reveal, r),
		"data-hidden": c ? void 0 : "",
		style: {
			...f,
			...i
		},
		...a
	});
}
var W = {
	header: "_header_1xwkv_1",
	text: "_text_1xwkv_9",
	title: "_title_1xwkv_14",
	description: "_description_1xwkv_22",
	action: "_action_1xwkv_29"
};
// src/components/SectionHeader/SectionHeader.tsx
function er({ title: e, description: t, action: n, as: r = "h2", className: i }) {
	return /* @__PURE__ */ D("div", {
		className: w(W.header, i),
		children: [/* @__PURE__ */ D("div", {
			className: W.text,
			children: [/* @__PURE__ */ E(r, {
				className: W.title,
				children: e
			}), t != null && /* @__PURE__ */ E("p", {
				className: W.description,
				children: t
			})]
		}), n != null && /* @__PURE__ */ E("div", {
			className: W.action,
			children: n
		})]
	});
}
var G = {
	root: "_root_1o5qc_1",
	fullWidth: "_fullWidth_1o5qc_10",
	segment: "_segment_1o5qc_13",
	input: "_input_1o5qc_29",
	sm: "_sm_1o5qc_54",
	md: "_md_1o5qc_61"
};
// src/components/SegmentedControl/SegmentedControl.tsx
function tr({ items: e, value: t, defaultValue: n, onValueChange: r, size: i = "md", fullWidth: a = !1, name: o, disabled: s = !1, className: l, ...u }) {
	let d = c(), [f, p] = on(t, n ?? e[0]?.value, r);
	return /* @__PURE__ */ E("div", {
		role: "radiogroup",
		className: w(G.root, G[i], a && G.fullWidth, l),
		...u,
		children: e.map((e) => /* @__PURE__ */ D("label", {
			className: G.segment,
			children: [/* @__PURE__ */ E("input", {
				type: "radio",
				className: G.input,
				name: o ?? d,
				value: e.value,
				checked: f === e.value,
				disabled: s || e.disabled,
				onChange: () => p(e.value)
			}), e.label]
		}, e.value))
	});
}
var K = {
	trigger: "_trigger_z4hy5_1",
	md: "_md_z4hy5_44",
	lg: "_lg_z4hy5_51",
	value: "_value_z4hy5_58",
	icon: "_icon_z4hy5_67",
	positioner: "_positioner_z4hy5_79",
	popup: "_popup_z4hy5_84",
	item: "_item_z4hy5_116",
	indicator: "_indicator_z4hy5_145"
};
// src/components/Select/Select.tsx
function nr({ items: e, value: t, defaultValue: n, onValueChange: r, placeholder: i = "선택", size: a = "lg", invalid: o, name: s, className: c, "aria-label": l, ...u }) {
	let d = R({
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
			className: w(K.trigger, K[a], c),
			children: [/* @__PURE__ */ E(y.Value, {
				className: K.value,
				placeholder: i
			}), /* @__PURE__ */ E(y.Icon, {
				className: K.icon,
				children: /* @__PURE__ */ E(ce, {})
			})]
		}), /* @__PURE__ */ E(y.Portal, { children: /* @__PURE__ */ E(y.Positioner, {
			alignItemWithTrigger: !1,
			sideOffset: 6,
			className: K.positioner,
			children: /* @__PURE__ */ E(y.Popup, {
				className: K.popup,
				children: /* @__PURE__ */ E(y.List, { children: e.map((e) => /* @__PURE__ */ D(y.Item, {
					value: e.value,
					disabled: e.disabled,
					className: K.item,
					children: [/* @__PURE__ */ E(y.ItemText, { children: e.label }), /* @__PURE__ */ E(y.ItemIndicator, {
						className: K.indicator,
						children: /* @__PURE__ */ E(se, {})
					})]
				}, e.value)) })
			})
		}) })]
	});
}
var rr = {
	skeleton: "_skeleton_1uwv1_1",
	shimmer: "_shimmer_1uwv1_37",
	text: "_text_1uwv1_24",
	circle: "_circle_1uwv1_29"
}, 
// src/components/Skeleton/Skeleton.tsx
ir = (e) => typeof e == "number" ? `${e}px` : e;
function ar({ variant: e = "rect", width: t, height: n, radius: r, className: i, style: a, ...o }) {
	let s = e === "circle" ? t ?? n : void 0, c = {
		"--_width": ir(s ?? t),
		"--_height": ir(s ?? n),
		"--_radius": ir(r)
	};
	return /* @__PURE__ */ E("span", {
		"aria-hidden": "true",
		className: w(rr.skeleton, e === "text" && rr.text, e === "circle" && rr.circle, i),
		style: {
			...c,
			...a
		},
		...o
	});
}
var q = {
	root: "_root_bun7n_1",
	control: "_control_bun7n_5",
	track: "_track_bun7n_20",
	indicator: "_indicator_bun7n_28",
	thumb: "_thumb_bun7n_33"
};
// src/components/Slider/Slider.tsx
function or({ value: e, defaultValue: t, onValueChange: n, onValueCommitted: r, min: i = 0, max: a = 100, step: o = 1, disabled: s, name: c, "aria-label": l, className: u }) {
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
		className: w(q.root, u),
		children: /* @__PURE__ */ E(b.Control, {
			className: q.control,
			children: /* @__PURE__ */ D(b.Track, {
				className: q.track,
				children: [/* @__PURE__ */ E(b.Indicator, { className: q.indicator }), /* @__PURE__ */ E(b.Thumb, {
					className: q.thumb,
					"aria-label": l
				})]
			})
		})
	});
}
var sr = {
	spinner: "_spinner_dahp3_1",
	spin: "_spin_dahp3_1",
	label: "_label_dahp3_13"
}, 
// src/components/Spinner/Spinner.tsx
cr = {
	sm: "1rem",
	md: "1.5rem",
	lg: "2rem"
};
function lr({ size: e = "md", label: t = "불러오는 중", className: n, style: r, ...i }) {
	return /* @__PURE__ */ D("span", {
		role: t ? "status" : void 0,
		...i,
		children: [/* @__PURE__ */ E("span", {
			"aria-hidden": "true",
			className: w(sr.spinner, n),
			style: {
				"--_size": cr[e],
				...r
			}
		}), t && /* @__PURE__ */ E("span", {
			className: sr.label,
			children: t
		})]
	});
}
var J = {
	root: "_root_awt5s_1",
	input: "_input_awt5s_12",
	control: "_control_awt5s_17",
	track: "_track_awt5s_35",
	sm: "_sm_awt5s_75",
	md: "_md_awt5s_80"
};
// src/components/Switch/Switch.tsx
function ur({ size: e = "md", className: t, style: n, children: r, ...i }) {
	return /* @__PURE__ */ D("label", {
		className: w(J.root, t),
		style: n,
		children: [/* @__PURE__ */ D("span", {
			className: w(J.control, J[e]),
			children: [/* @__PURE__ */ E("input", {
				type: "checkbox",
				role: "switch",
				className: J.input,
				...i
			}), /* @__PURE__ */ E("span", { className: J.track })]
		}), r != null && /* @__PURE__ */ E("span", { children: r })]
	});
}
var dr = {
	scroll: "_scroll_1m7pm_1",
	table: "_table_1m7pm_6",
	compact: "_compact_1m7pm_45"
};
// src/components/Table/Table.tsx
function ei({ density: e = "normal", className: t, ...n }) {
	return /* @__PURE__ */ E("div", {
		className: dr.scroll,
		children: /* @__PURE__ */ E("table", {
			className: w(dr.table, e === "compact" && dr.compact, t),
			...n
		})
	});
}
var Y = {
	list: "_list_rhfce_1",
	fullWidth: "_fullWidth_rhfce_10",
	tab: "_tab_rhfce_10",
	indicator: "_indicator_rhfce_44",
	panel: "_panel_rhfce_60"
}, ti = {
	Root: x.Root,
	List: 
	// src/components/Tabs/Tabs.tsx
	function({ fullWidth: e = !1, className: t, children: n, ...r }) {
		return /* @__PURE__ */ D(x.List, {
			className: w(Y.list, e && Y.fullWidth, t),
			...r,
			children: [n, /* @__PURE__ */ E(x.Indicator, { className: Y.indicator })]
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
}, ni = {
	text: "_text_aenkj_1",
	truncate: "_truncate_aenkj_10",
	clamp: "_clamp_aenkj_16"
}, 
// src/components/Text/Text.tsx
ri = {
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
};
function ii({ as: e = "span", level: t = "t5", weight: n = "regular", color: r = "normal", truncate: i = !1, lineClamp: a, className: o, style: s, ...c }) {
	let l = {
		"--_size": `var(--shu-typo-${t}-size)`,
		"--_line-height": `var(--shu-typo-${t}-line-height)`,
		"--_weight": `var(--shu-font-weight-${n})`,
		"--_color": ri[r],
		...a ? { "--_lines": a } : null
	};
	return /* @__PURE__ */ E(e, {
		className: w(ni.text, i && ni.truncate, a ? ni.clamp : null, o),
		style: {
			...l,
			...s
		},
		...c
	});
}
var ai = {
	control: "_control_mfr3p_1",
	textarea: "_textarea_mfr3p_34",
	autoGrow: "_autoGrow_mfr3p_57"
};
// src/components/TextArea/TextArea.tsx
function oi({ invalid: e, autoGrow: t = !1, rows: n = 3, className: r, style: i, ...a }) {
	let { invalid: o, ...s } = R({
		...a,
		invalid: e
	});
	return /* @__PURE__ */ E("div", {
		className: w(ai.control, r),
		style: i,
		"data-invalid": o ? "" : void 0,
		"data-disabled": s.disabled ? "" : void 0,
		children: /* @__PURE__ */ E("textarea", {
			...a,
			...s,
			rows: n,
			className: w(ai.textarea, t && ai.autoGrow)
		})
	});
}
var X = {
	button: "_button_142nt_1",
	underline: "_underline_142nt_45",
	sm: "_sm_142nt_50",
	md: "_md_142nt_55",
	lg: "_lg_142nt_60",
	primary: "_primary_142nt_65",
	neutral: "_neutral_142nt_69",
	danger: "_danger_142nt_73",
	icon: "_icon_142nt_77"
};
// src/components/TextButton/TextButton.tsx
function si({ color: e = "primary", size: t = "md", underline: n = !1, leading: r, trailing: i, className: a, children: o, type: s = "button", ...c }) {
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
	control: "_control_10vk4_1",
	line: "_line_10vk4_31",
	md: "_md_10vk4_50",
	lg: "_lg_10vk4_57",
	input: "_input_10vk4_69",
	slot: "_slot_10vk4_91"
};
// src/components/TextInput/TextInput.tsx
function ci({ variant: e = "box", size: t = "lg", invalid: n, leading: r, trailing: i, className: a, style: o, inputClassName: s, inputStyle: c, type: l = "text", ...u }) {
	let { invalid: d, ...f } = R({
		...u,
		invalid: n
	});
	return /* @__PURE__ */ D("div", {
		className: w(Z.control, Z[t], e === "line" && Z.line, a),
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
	viewport: "_viewport_17laj_1",
	toast: "_toast_17laj_15",
	icon: "_icon_17laj_44",
	text: "_text_17laj_63",
	title: "_title_17laj_67",
	description: "_description_17laj_74"
};
// src/components/Toast/Toast.tsx
function li() {
	let { toasts: e } = S.useToastManager();
	return e.map((e) => /* @__PURE__ */ D(S.Root, {
		toast: e,
		className: Q.toast,
		swipeDirection: "down",
		children: [(e.type === "success" || e.type === "error") && /* @__PURE__ */ E("span", {
			className: Q.icon,
			"aria-hidden": "true",
			children: e.type === "success" ? /* @__PURE__ */ E(se, {}) : /* @__PURE__ */ E(oe, {})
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
function ui({ duration: e = 3e3, limit: t = 3, children: n }) {
	return /* @__PURE__ */ D(S.Provider, {
		timeout: e,
		limit: t,
		children: [n, /* @__PURE__ */ E(S.Portal, { children: /* @__PURE__ */ E(S.Viewport, {
			className: Q.viewport,
			children: /* @__PURE__ */ E(li, {})
		}) })]
	});
}
function di() {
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
var ea = {
	positioner: "_positioner_1588d_1",
	popup: "_popup_1588d_6"
};
// src/components/Tooltip/Tooltip.tsx
function ta({ content: e, side: t = "top", delay: n = 400, children: r }) {
	return /* @__PURE__ */ D(C.Root, { children: [/* @__PURE__ */ E(C.Trigger, {
		render: r,
		delay: n
	}), /* @__PURE__ */ E(C.Portal, { children: /* @__PURE__ */ E(C.Positioner, {
		side: t,
		sideOffset: 8,
		className: ea.positioner,
		children: /* @__PURE__ */ E(C.Popup, {
			className: ea.popup,
			children: e
		})
	}) })] });
}
var na = C.Provider, $ = {
	bar: "_bar_254zi_1",
	sticky: "_sticky_254zi_14",
	leading: "_leading_254zi_20",
	trailing: "_trailing_254zi_21",
	title: "_title_254zi_32"
};
// src/components/TopBar/TopBar.tsx
function ra({ title: e, leading: t, trailing: n, sticky: r = !0, className: i, ...a }) {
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
var ia = { root: "_root_ykads_1" };
// src/theme/ThemeProvider.tsx
function aa({ theme: e = "system", className: t, ...n }) {
	return /* @__PURE__ */ E("div", {
		"data-theme": e === "system" ? void 0 : e,
		className: [ia.root, t].filter(Boolean).join(" "),
		...n
	});
}
function oa(e, t = document.documentElement) {
	e === "system" ? t.removeAttribute("data-theme") : t.setAttribute("data-theme", e);
}
// src/utils/usePrefersReducedMotion.ts
var sa = "(prefers-reduced-motion: reduce)";
function ca(e) {
	let t = window.matchMedia?.(sa);
	return t?.addEventListener("change", e), () => t?.removeEventListener("change", e);
}
function la() {
	return f(ca, () => window.matchMedia?.(sa).matches ?? !1, () => !1);
}
export { at as AlertDialog, t as AnimatedNumber, n as Badge, r as BottomCTA, ie as BottomSheet, ae as Button, de as Carousel, tt as Checkbox, rt as Collapse, ot as ConfirmDialog, st as Divider, lt as Field, M as IconButton, ut as ListRow, dt as Menu, tn as Modal, rn as Popover, an as ProgressBar, ln as Radio, cn as RadioGroup, dn as Reveal, er as SectionHeader, tr as SegmentedControl, nr as Select, ar as Skeleton, or as Slider, lr as Spinner, ur as Switch, ei as Table, ti as Tabs, ii as Text, oi as TextArea, si as TextButton, ci as TextInput, aa as ThemeProvider, ui as ToastProvider, ta as Tooltip, na as TooltipProvider, ra as TopBar, oa as applyTheme, R as useFieldControl, la as usePrefersReducedMotion, di as useToast };

//# sourceMappingURL=index.js.map