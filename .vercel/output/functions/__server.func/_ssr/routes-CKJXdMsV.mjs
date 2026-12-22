import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as MapPin } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CKJXdMsV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EVENT = {
	name: "伏特夜",
	mark: "VOLTA",
	when: "2027年4月17日 · 周六",
	hours: "14:00–22:00",
	city: "广州白云",
	place: "电流仓 7 号",
	startISO: "2027-04-17T14:00:00+08:00"
};
var TIERS = [
	{
		id: "observe",
		name: "旁听",
		en: "OBSERVE",
		price: 0,
		left: 18,
		total: 40,
		note: "站席。不含工作坊。",
		perks: [
			"四场演讲",
			"圆桌可听",
			"夜场可留"
		]
	},
	{
		id: "standard",
		name: "标准",
		en: "STANDARD",
		price: 199,
		left: 64,
		total: 140,
		note: "座席和资料袋。工作坊不开放。",
		perks: [
			"座席",
			"资料袋",
			"夜场"
		]
	},
	{
		id: "access",
		name: "全通",
		en: "ACCESS",
		price: 499,
		left: 9,
		total: 24,
		note: "前排，并可进工作坊。",
		perks: [
			"前排",
			"圆桌提问",
			"工作坊二选一"
		]
	}
];
function remaining(id, held) {
	const tier = TIERS.find((item) => item.id === id);
	if (!tier) return 0;
	return Math.max(0, tier.left - (held === id ? 1 : 0));
}
function tierById(id) {
	const tier = TIERS.find((item) => item.id === id);
	if (!tier) throw new Error("unknown tier");
	return tier;
}
function formatPrice(price) {
	return price === 0 ? "免费" : `${price} 元`;
}
var SCHEDULE = [
	{
		time: "14:00",
		title: "签到",
		place: "门厅",
		detail: "凭确认码进场。旁听不发座席牌。"
	},
	{
		time: "14:40",
		title: "开场",
		place: "主舞台",
		detail: "只讲安全、议程和清场时间。"
	},
	{
		time: "15:00",
		title: "林澄",
		place: "主舞台",
		detail: "10kV 环网柜的误动，通常不是保护的错。"
	},
	{
		time: "15:40",
		title: "冈田真耶",
		place: "主舞台",
		detail: "机柜功率密度越过 40kW 之后。"
	},
	{
		time: "16:20",
		title: "换场",
		place: "休息区",
		detail: "二十分钟。咖啡在北墙。"
	},
	{
		time: "16:40",
		title: "周衡",
		place: "主舞台",
		detail: "园区网不要再按办公室来设计。"
	},
	{
		time: "17:20",
		title: "Aisha Rahman",
		place: "主舞台",
		detail: "边缘节点掉电时，业务该怎么死。"
	},
	{
		time: "18:00",
		title: "圆桌",
		place: "主舞台",
		detail: "停电演练怎么写进运维手册。四位讲者留场。"
	},
	{
		time: "19:00",
		title: "工作坊",
		place: "西车间",
		detail: "二选一：配电实操，或园区网分段。仅全通。"
	},
	{
		time: "20:30",
		title: "夜场",
		place: "吧台",
		detail: "自由交流。二十二点清场，不延时。"
	}
];
var SPEAKERS = [
	{
		id: "lin",
		name: "林澄",
		role: "配电自动化",
		org: "澄川电力",
		talk: "10kV 环网柜的误动，通常不是保护的错",
		image: "/event/lin.jpg"
	},
	{
		id: "maya",
		name: "冈田真耶",
		role: "数据中心电力",
		org: "北栈机房",
		talk: "机柜功率密度越过 40kW 之后",
		image: "/event/maya.jpg"
	},
	{
		id: "zhou",
		name: "周衡",
		role: "园区网络",
		org: "衡纪网络",
		talk: "园区网不要再按办公室来设计",
		image: "/event/zhou.jpg"
	},
	{
		id: "aisha",
		name: "Aisha Rahman",
		role: "边缘计算",
		org: "岸线系统",
		talk: "边缘节点掉电时，业务该怎么死",
		image: "/event/aisha.jpg"
	}
];
var MARQUEE = [
	"10kV 误动",
	"机柜 40kW",
	"园区网分段",
	"边缘掉电",
	"停电演练",
	"工作坊二选一",
	"22:00 清场",
	"全通剩 9 席"
];
var NAV = [
	{
		id: "countdown",
		label: "倒计时"
	},
	{
		id: "schedule",
		label: "日程"
	},
	{
		id: "speakers",
		label: "嘉宾"
	},
	{
		id: "tickets",
		label: "票档"
	},
	{
		id: "venue",
		label: "场地"
	},
	{
		id: "rsvp",
		label: "报名"
	}
];
function SiteNav() {
	const [active, setActive] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const nodes = NAV.map((item) => document.getElementById(item.id)).filter((node) => Boolean(node));
		if (!nodes.length) return;
		const observer = new IntersectionObserver((entries) => {
			const hit = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (hit?.target.id) setActive(hit.target.id);
		}, {
			rootMargin: "-30% 0px -55% 0px",
			threshold: [
				.1,
				.25,
				.5
			]
		});
		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);
	const links = NAV.map((item) => {
		const on = active === item.id;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: `#${item.id}`,
			"aria-current": on ? "location" : void 0,
			onClick: () => setActive(item.id),
			className: `inline-flex h-11 shrink-0 items-center px-3 text-sm ${on ? "bg-ink text-cream" : "text-ink hover:bg-paper"}`,
			children: item.label
		}, item.id);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-x-0 top-0 z-50 border-b border-ink bg-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1 bg-chartreuse" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 lg:h-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#top",
						className: "shrink-0 font-display text-2xl leading-none tracking-wide text-vermilion",
						children: "VOLTA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "页面段落",
						className: "nav-scroll hidden min-w-0 flex-1 gap-1 overflow-x-auto lg:flex",
						children: links
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#rsvp",
						className: "ml-auto inline-flex h-11 shrink-0 items-center bg-vermilion px-3 text-sm font-medium text-cream lg:ml-0",
						children: "报名"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "页面段落",
				className: "nav-scroll flex gap-1 overflow-x-auto px-2 pb-1 lg:hidden",
				children: links
			})
		]
	});
}
var KEY = "volta-rsvp-v1";
var EMPTY = {
	name: "",
	email: "",
	org: "",
	note: "",
	tier: "standard"
};
function isTier(value) {
	return TIERS.some((tier) => tier.id === value);
}
function parseRecord(raw) {
	try {
		const data = JSON.parse(raw);
		if (!data || typeof data.name !== "string" || typeof data.email !== "string") return null;
		if (typeof data.tier !== "string" || !isTier(data.tier)) return null;
		if (typeof data.code !== "string" || typeof data.at !== "string") return null;
		return {
			name: data.name,
			email: data.email,
			org: typeof data.org === "string" ? data.org : "",
			note: typeof data.note === "string" ? data.note : "",
			tier: data.tier,
			code: data.code,
			at: data.at
		};
	} catch {
		return null;
	}
}
function makeCode() {
	const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	const bytes = /* @__PURE__ */ new Uint8Array(4);
	crypto.getRandomValues(bytes);
	let out = "VT-";
	for (const byte of bytes) out += alphabet[byte % 32];
	return out;
}
function useRsvp() {
	const [record, setRecord] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(EMPTY);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [storageNote, setStorageNote] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		try {
			const saved = parseRecord(localStorage.getItem(KEY) ?? "");
			if (saved) {
				setRecord(saved);
				setDraft({
					name: saved.name,
					email: saved.email,
					org: saved.org,
					note: saved.note,
					tier: saved.tier
				});
			}
		} catch {
			setStorageNote("读不到这台设备上的报名记录。");
		}
		setReady(true);
	}, []);
	function save(next) {
		const item = {
			name: next.name.trim(),
			email: next.email.trim(),
			org: next.org.trim(),
			note: next.note.trim(),
			tier: next.tier,
			code: makeCode(),
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		try {
			localStorage.setItem(KEY, JSON.stringify(item));
			setStorageNote(null);
		} catch {
			setStorageNote("浏览器拦截了本地存储，刷新后这次报名会消失。");
		}
		setRecord(item);
		setDraft({
			name: item.name,
			email: item.email,
			org: item.org,
			note: item.note,
			tier: item.tier
		});
	}
	function clear() {
		try {
			localStorage.removeItem(KEY);
		} catch {
			setStorageNote("浏览器拦截了本地存储。");
		}
		setRecord(null);
	}
	function setTier(tier) {
		setDraft((current) => ({
			...current,
			tier
		}));
	}
	return {
		record,
		draft,
		setDraft,
		setTier,
		ready,
		save,
		clear,
		storageNote
	};
}
var START = Date.parse(EVENT.startISO);
function useCountdown() {
	const [now, setNow] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const tick = () => setNow(Date.now());
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	if (now === null) return null;
	const diff = Math.max(0, START - now);
	const total = Math.floor(diff / 1e3);
	const pad = (value) => String(value).padStart(2, "0");
	return {
		d: String(Math.floor(total / 86400)),
		h: pad(Math.floor(total % 86400 / 3600)),
		m: pad(Math.floor(total % 3600 / 60)),
		s: pad(total % 60),
		done: diff === 0
	};
}
function Frame({ src, alt, className }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `flex items-end bg-ink p-4 ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-4xl text-chartreuse",
			children: "VOLTA"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		width: 1200,
		height: 1600,
		className,
		onError: () => setFailed(true)
	});
}
function Head({ kicker, title, index, tone = "light" }) {
	const dark = tone === "dark";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `mb-8 flex items-end justify-between gap-4 border-b pb-3 ${dark ? "border-cream/30" : "border-ink"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-xs font-medium tracking-widest ${dark ? "text-chartreuse" : "text-vermilion"}`,
			children: kicker
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: `mt-1 text-4xl font-black tracking-tight ${dark ? "text-cream" : "text-ink"}`,
			children: title
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": true,
			className: `font-display text-4xl leading-none ${dark ? "text-cream/30" : "text-ink/25"}`,
			children: index
		})]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "mx-auto grid max-w-6xl items-end gap-8 px-4 pt-8 pb-12 lg:grid-cols-12 lg:pt-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl tracking-widest text-vermilion",
					children: "VOLTA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-6xl font-black tracking-tight sm:text-8xl",
					children: "伏特夜"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-lg",
					children: "电力与网络，只开一夜。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-pretty text-muted",
					children: "四个演讲，一场圆桌，一个只收全通的工作坊。二十二点清场，不延时。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm font-medium",
					children: [
						EVENT.when,
						" · ",
						EVENT.hours,
						" · ",
						EVENT.city
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#rsvp",
						className: "inline-flex h-12 items-center bg-ink px-5 text-sm font-medium text-cream hover:bg-vermilion",
						children: "锁定席位"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#schedule",
						className: "inline-flex h-12 items-center border border-ink px-5 text-sm font-medium hover:bg-ink hover:text-cream",
						children: "看日程"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative lg:col-span-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute -bottom-3 -left-3 hidden h-full w-full bg-chartreuse sm:block"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
				src: "/event/hero.jpg",
				alt: "电流仓内景：混凝土屋架、红色舞台光和黄绿工作灯",
				className: "relative aspect-video w-full object-cover"
			})]
		})]
	});
}
function Countdown({ held }) {
	const parts = useCountdown();
	const cells = [
		{
			label: "天",
			value: parts?.d ?? "000"
		},
		{
			label: "时",
			value: parts?.h ?? "00"
		},
		{
			label: "分",
			value: parts?.m ?? "00"
		},
		{
			label: "秒",
			value: parts?.s ?? "00"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "countdown",
		className: " bg-ink text-cream",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-12 sm:items-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sm:col-span-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-chartreuse",
							children: "距开场"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "font-display text-4xl leading-none text-cream/30",
							children: "01"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-pretty text-lg",
						children: [
							EVENT.when,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							EVENT.hours.split("–")[0],
							" 广州时间 · ",
							EVENT.place
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-cream/80",
						children: [
							"全通剩余 ",
							remaining("access", held),
							" 席"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2 sm:col-span-8",
				children: parts?.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "col-span-4 text-3xl font-black text-chartreuse",
					children: "已到开场时间"
				}) : cells.map((cell) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `font-black text-4xl tabular-nums sm:text-6xl ${parts ? "text-chartreuse" : "text-cream/20"}`,
					children: cell.value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs tracking-widest text-cream/70",
					children: cell.label
				})] }, cell.label))
			})]
		})
	});
}
function Marquee() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-hidden border-y border-ink bg-chartreuse text-ink",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "marquee-track py-3",
			children: [0, 1].map((copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex",
				children: MARQUEE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "px-4 text-sm font-bold whitespace-nowrap",
					children: item
				}, `${copy}-${item}`))
			}, copy))
		})
	});
}
function Schedule() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "schedule",
		className: "",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				kicker: "一天排完",
				title: "日程",
				index: "02"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "border-y border-ink",
				children: SCHEDULE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-1 border-b border-line py-4 last:border-b-0 sm:grid-cols-12 sm:items-baseline sm:gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							dateTime: item.time,
							className: "font-black text-vermilion tabular-nums sm:col-span-2",
							children: item.time
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold sm:col-span-3",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted sm:col-span-2",
							children: item.place
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-pretty sm:col-span-5",
							children: item.detail
						})
					]
				}, `${item.time}-${item.title}`))
			})]
		})
	});
}
function Speakers() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "speakers",
		className: " bg-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				kicker: "四个人，各四十分钟",
				title: "嘉宾",
				index: "03"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-10",
				children: SPEAKERS.map((speaker, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "grid gap-4 border-t border-ink pt-6 sm:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
						src: speaker.image,
						alt: `${speaker.name}，${speaker.role}`,
						className: "h-64 w-full object-cover object-top sm:col-span-4 sm:h-80"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-3xl text-vermilion",
								children: ["0", index + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-2xl font-black tracking-tight sm:text-3xl",
								children: speaker.talk
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-lg font-bold",
								children: speaker.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									speaker.role,
									" · ",
									speaker.org
								]
							})
						]
					})]
				}, speaker.id))
			})]
		})
	});
}
function Tickets({ held, selected, ready, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "tickets",
		className: "",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					kicker: "余量按本机计算",
					title: "票档",
					index: "04"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-8 max-w-2xl text-pretty text-muted",
					children: "下面是示意库存。提交报名后，只在这台设备上扣 1 席，不会产生订单。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 lg:grid-cols-3",
					children: TIERS.map((tier) => {
						const left = remaining(tier.id, held);
						const hot = left <= 12;
						const chosen = !held && selected === tier.id;
						const locked = held === tier.id;
						let action = "用这个票档报名";
						if (!ready) action = "读取中";
						else if (locked) action = "已锁定";
						else if (held) action = "查看报名";
						else if (chosen) action = "当前选择 · 去报名";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `flex flex-col border-2 bg-paper p-5 ${chosen || locked ? "border-vermilion" : "border-ink"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3 border-b border-dashed border-line pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-3xl tracking-wide",
										children: tier.en
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold",
										children: tier.name
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-right text-2xl font-black tabular-nums",
										children: formatPrice(tier.price)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm",
									children: tier.note
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-4 grid gap-2",
									children: tier.perks.map((perk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": true,
											className: "size-2 bg-vermilion"
										}), perk]
									}, perk))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: hot ? "font-bold text-vermilion" : "text-muted",
											children: hot ? `仅剩 ${left} 席` : `剩余 ${left} 席`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums text-muted",
											children: [
												left,
												"/",
												tier.total
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 h-2 bg-line",
										role: "meter",
										"aria-label": `${tier.name}剩余席位`,
										"aria-valuemin": 0,
										"aria-valuemax": tier.total,
										"aria-valuenow": left,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `h-full ${hot ? "bg-vermilion" : "bg-ink"}`,
											style: { width: `${tier.total === 0 ? 0 : left / tier.total * 100}%` }
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-6 h-12 w-full bg-ink text-sm font-medium text-cream hover:bg-vermilion disabled:opacity-50",
									disabled: !ready,
									onClick: () => onPick(tier.id),
									children: action
								})
							]
						}, tier.id);
					})
				})
			]
		})
	});
}
function Zone({ className, title, meta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex min-h-24 flex-col justify-between p-3 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-bold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: meta
		})]
	});
}
function Venue() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "venue",
		className: " bg-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
				kicker: "示意平面，不是导航",
				title: "场地",
				index: "05"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
					src: "/event/venue.jpg",
					alt: "傍晚的电流仓外立面，卷帘门半开",
					className: "aspect-video w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					role: "img",
					"aria-label": "电流仓平面：门厅、休息区、主舞台、西车间、吧台",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zone, {
							className: "col-span-2 min-h-32 bg-vermilion text-cream",
							title: "主舞台",
							meta: "演讲 / 圆桌 / 夜场"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zone, {
							className: "bg-ink text-cream",
							title: "门厅",
							meta: "签到"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zone, {
							className: "bg-chartreuse text-ink",
							title: "休息区",
							meta: "北墙咖啡"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zone, {
							className: "bg-ink text-cream",
							title: "西车间",
							meta: "工作坊"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zone, {
							className: "border border-ink bg-cream text-ink",
							title: "吧台",
							meta: "夜场"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
						className: "mt-1 size-5 shrink-0",
						"aria-hidden": true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: EVENT.place
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "广州市白云区电流一路 7 号"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-pretty text-muted",
							children: "示意地址，没有接驳，也不提供导航。仓门 14:00 开，22:00 清场。"
						})
					] })]
				})] })]
			})]
		})
	});
}
var FIELD = "h-12 w-full border border-ink bg-paper px-3 text-base text-ink outline-none placeholder:text-muted";
function validate(draft) {
	const errors = {};
	if (draft.name.trim().length < 2) errors.name = "姓名至少 2 个字";
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = "邮箱格式不对";
	return errors;
}
function Rsvp({ rsvp }) {
	const { record, draft, setDraft, ready, save, clear, storageNote } = rsvp;
	const [errors, setErrors] = (0, import_react.useState)({});
	const [revoked, setRevoked] = (0, import_react.useState)(false);
	const statusRef = (0, import_react.useRef)(null);
	const justSaved = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (justSaved.current && record) {
			justSaved.current = false;
			statusRef.current?.focus();
		}
	}, [record]);
	function onSubmit(event) {
		event.preventDefault();
		const next = validate(draft);
		setErrors(next);
		const first = Object.keys(next)[0];
		if (first) {
			document.getElementById(first)?.focus();
			return;
		}
		justSaved.current = true;
		setRevoked(false);
		save(draft);
	}
	let body;
	if (!ready) body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-cream/80",
		children: "正在读取这台设备上的报名记录。"
	});
	else if (record) {
		const tier = tierById(record.tier);
		const when = new Intl.DateTimeFormat("zh-CN", {
			dateStyle: "medium",
			timeStyle: "short",
			timeZone: "Asia/Shanghai"
		}).format(new Date(record.at));
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "status",
			className: "border border-chartreuse p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					ref: statusRef,
					tabIndex: -1,
					className: "text-sm font-medium text-chartreuse",
					children: "报名已记下"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-5xl tracking-wide text-cream",
					children: record.code
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-6 grid gap-4 text-sm sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-cream/70",
							children: "姓名"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-lg font-bold",
							children: record.name
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-cream/70",
							children: "票档"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "text-lg font-bold",
							children: [
								tier.name,
								" · ",
								formatPrice(tier.price)
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-cream/70",
							children: "邮箱"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-lg font-bold break-all",
							children: record.email
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-cream/70",
							children: "时间"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-lg font-bold",
							children: when
						})] }),
						record.org ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-cream/70",
							children: "单位"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-lg font-bold",
							children: record.org
						})] }) : null,
						record.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-cream/70",
								children: "备注"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-lg",
								children: record.note
							})]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 max-w-xl text-pretty text-sm text-cream/80",
					children: [
						"确认码存在这台设备里，刷新还在。没有邮件，也没有扣款。",
						tier.name,
						"已在本机锁定 1 席。"
					]
				}),
				storageNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-chartreuse",
					children: storageNote
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-6 h-12 border border-cream px-5 text-sm text-cream hover:bg-cream hover:text-ink",
					onClick: () => {
						clear();
						setRevoked(true);
					},
					children: "撤销这笔报名"
				})
			]
		});
	} else body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		noValidate: true,
		onSubmit,
		className: "grid gap-4",
		children: [
			revoked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "text-sm text-chartreuse",
				children: "已撤销。席位已释放，可以重新提交。"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-2 text-sm",
					htmlFor: "name",
					children: [
						"姓名",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "name",
							name: "name",
							autoComplete: "name",
							maxLength: 40,
							value: draft.name,
							"aria-invalid": Boolean(errors.name),
							"aria-describedby": errors.name ? "name-error" : void 0,
							onChange: (event) => {
								setDraft({
									...draft,
									name: event.target.value
								});
								if (errors.name) setErrors({
									...errors,
									name: void 0
								});
							},
							className: FIELD
						}),
						errors.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							id: "name-error",
							className: "text-chartreuse",
							children: errors.name
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-2 text-sm",
					htmlFor: "email",
					children: [
						"邮箱",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "email",
							name: "email",
							type: "email",
							autoComplete: "email",
							inputMode: "email",
							maxLength: 80,
							value: draft.email,
							"aria-invalid": Boolean(errors.email),
							"aria-describedby": errors.email ? "email-error" : void 0,
							onChange: (event) => {
								setDraft({
									...draft,
									email: event.target.value
								});
								if (errors.email) setErrors({
									...errors,
									email: void 0
								});
							},
							className: FIELD
						}),
						errors.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							id: "email-error",
							className: "text-chartreuse",
							children: errors.email
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-2 text-sm",
				htmlFor: "org",
				children: ["单位（可选）", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "org",
					name: "organization",
					autoComplete: "organization",
					maxLength: 40,
					value: draft.org,
					onChange: (event) => setDraft({
						...draft,
						org: event.target.value
					}),
					className: FIELD
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm",
					children: "票档"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2",
					children: TIERS.map((tier) => {
						const on = draft.tier === tier.id;
						const left = remaining(tier.id, null);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: `flex min-h-12 cursor-pointer items-center justify-between gap-3 border px-3 py-2 ${on ? "border-chartreuse bg-cream text-ink" : "border-cream/40 text-cream"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "radio",
									name: "tier",
									value: tier.id,
									checked: on,
									onChange: () => setDraft({
										...draft,
										tier: tier.id
									}),
									className: "size-4 accent-vermilion"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold",
									children: [tier.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-2 font-normal",
										children: formatPrice(tier.price)
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-sm tabular-nums ${on ? "text-muted" : "text-cream/70"}`,
								children: ["剩 ", left]
							})]
						}, tier.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-2 text-sm",
				htmlFor: "note",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-baseline justify-between",
					children: ["备注（可选）", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums text-cream/70",
						children: [draft.note.length, "/160"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "note",
					name: "note",
					maxLength: 160,
					rows: 4,
					value: draft.note,
					onChange: (event) => setDraft({
						...draft,
						note: event.target.value
					}),
					className: `${FIELD} h-auto py-3`
				})]
			}),
			storageNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-chartreuse",
				children: storageNote
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "h-12 bg-chartreuse text-sm font-bold text-ink hover:bg-cream",
				children: "提交报名"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "rsvp",
		className: " bg-ink text-cream",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {
					kicker: "只写在这台设备",
					title: "报名",
					index: "06",
					tone: "dark"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-pretty text-cream/80",
							children: "填姓名、邮箱和票档。提交后给你一个确认码，票档余量跟着减 1。"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-8",
						children: body
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "mt-16 border-t border-cream/30 pt-6 text-sm text-cream/70",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["电流仓 · 伏特夜 · ", EVENT.when] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: "讲者、地址和余量都是示意。"
					})]
				})
			]
		})
	});
}
function VoltaPage() {
	const rsvp = useRsvp();
	function onPick(id) {
		if (!rsvp.record) rsvp.setTier(id);
		const node = document.getElementById("rsvp");
		if (!node) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		node.scrollIntoView({
			behavior: reduce ? "auto" : "smooth",
			block: "start"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pt-28 lg:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Countdown, { held: rsvp.record?.tier ?? null }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Schedule, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Speakers, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tickets, {
				held: rsvp.record?.tier ?? null,
				selected: rsvp.draft.tier,
				ready: rsvp.ready,
				onPick
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Venue, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rsvp, { rsvp })
		]
	})] });
}
var SplitComponent = VoltaPage;
export { SplitComponent as component };
