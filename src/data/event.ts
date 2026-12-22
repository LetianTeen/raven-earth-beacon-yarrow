export const EVENT = {
  name: "伏特夜",
  mark: "VOLTA",
  when: "2027年4月17日 · 周六",
  hours: "14:00–22:00",
  city: "广州白云",
  place: "电流仓 7 号",
  startISO: "2027-04-17T14:00:00+08:00",
};

export type TierId = "observe" | "standard" | "access";

export type Tier = {
  id: TierId;
  name: string;
  en: string;
  price: number;
  left: number;
  total: number;
  note: string;
  perks: string[];
};

export const TIERS: Tier[] = [
  {
    id: "observe",
    name: "旁听",
    en: "OBSERVE",
    price: 0,
    left: 18,
    total: 40,
    note: "站席。不含工作坊。",
    perks: ["四场演讲", "圆桌可听", "夜场可留"],
  },
  {
    id: "standard",
    name: "标准",
    en: "STANDARD",
    price: 199,
    left: 64,
    total: 140,
    note: "座席和资料袋。工作坊不开放。",
    perks: ["座席", "资料袋", "夜场"],
  },
  {
    id: "access",
    name: "全通",
    en: "ACCESS",
    price: 499,
    left: 9,
    total: 24,
    note: "前排，并可进工作坊。",
    perks: ["前排", "圆桌提问", "工作坊二选一"],
  },
];

export function remaining(id: TierId, held: TierId | null) {
  const tier = TIERS.find((item) => item.id === id);
  if (!tier) return 0;
  return Math.max(0, tier.left - (held === id ? 1 : 0));
}

export function tierById(id: TierId) {
  const tier = TIERS.find((item) => item.id === id);
  if (!tier) throw new Error("unknown tier");
  return tier;
}

export function formatPrice(price: number) {
  return price === 0 ? "免费" : `${price} 元`;
}

export const SCHEDULE = [
  { time: "14:00", title: "签到", place: "门厅", detail: "凭确认码进场。旁听不发座席牌。" },
  { time: "14:40", title: "开场", place: "主舞台", detail: "只讲安全、议程和清场时间。" },
  { time: "15:00", title: "林澄", place: "主舞台", detail: "10kV 环网柜的误动，通常不是保护的错。" },
  { time: "15:40", title: "冈田真耶", place: "主舞台", detail: "机柜功率密度越过 40kW 之后。" },
  { time: "16:20", title: "换场", place: "休息区", detail: "二十分钟。咖啡在北墙。" },
  { time: "16:40", title: "周衡", place: "主舞台", detail: "园区网不要再按办公室来设计。" },
  { time: "17:20", title: "Aisha Rahman", place: "主舞台", detail: "边缘节点掉电时，业务该怎么死。" },
  { time: "18:00", title: "圆桌", place: "主舞台", detail: "停电演练怎么写进运维手册。四位讲者留场。" },
  { time: "19:00", title: "工作坊", place: "西车间", detail: "二选一：配电实操，或园区网分段。仅全通。" },
  { time: "20:30", title: "夜场", place: "吧台", detail: "自由交流。二十二点清场，不延时。" },
];

export const SPEAKERS = [
  {
    id: "lin",
    name: "林澄",
    role: "配电自动化",
    org: "澄川电力",
    talk: "10kV 环网柜的误动，通常不是保护的错",
    image: "/event/lin.jpg",
  },
  {
    id: "maya",
    name: "冈田真耶",
    role: "数据中心电力",
    org: "北栈机房",
    talk: "机柜功率密度越过 40kW 之后",
    image: "/event/maya.jpg",
  },
  {
    id: "zhou",
    name: "周衡",
    role: "园区网络",
    org: "衡纪网络",
    talk: "园区网不要再按办公室来设计",
    image: "/event/zhou.jpg",
  },
  {
    id: "aisha",
    name: "Aisha Rahman",
    role: "边缘计算",
    org: "岸线系统",
    talk: "边缘节点掉电时，业务该怎么死",
    image: "/event/aisha.jpg",
  },
];

export const MARQUEE = [
  "10kV 误动",
  "机柜 40kW",
  "园区网分段",
  "边缘掉电",
  "停电演练",
  "工作坊二选一",
  "22:00 清场",
  "全通剩 9 席",
];

export type RsvpRecord = {
  name: string;
  email: string;
  org: string;
  note: string;
  tier: TierId;
  code: string;
  at: string;
};

export const NAV = [
  { id: "countdown", label: "倒计时" },
  { id: "schedule", label: "日程" },
  { id: "speakers", label: "嘉宾" },
  { id: "tickets", label: "票档" },
  { id: "venue", label: "场地" },
  { id: "rsvp", label: "报名" },
] as const;
