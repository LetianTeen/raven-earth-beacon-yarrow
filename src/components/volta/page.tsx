import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { MapPin } from "lucide-react";
import {
  EVENT,
  MARQUEE,
  SCHEDULE,
  SPEAKERS,
  TIERS,
  formatPrice,
  remaining,
  tierById,
  type TierId,
} from "@/data/event";
import { SiteNav } from "@/components/volta/nav";
import { useRsvp, type Draft } from "@/components/volta/state";

const START = Date.parse(EVENT.startISO);

type Parts = { d: string; h: string; m: string; s: string; done: boolean };

function useCountdown(): Parts | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (now === null) return null;
  const diff = Math.max(0, START - now);
  const total = Math.floor(diff / 1000);
  const pad = (value: number) => String(value).padStart(2, "0");
  return {
    d: String(Math.floor(total / 86400)),
    h: pad(Math.floor((total % 86400) / 3600)),
    m: pad(Math.floor((total % 3600) / 60)),
    s: pad(total % 60),
    done: diff === 0,
  };
}

function Frame({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-end bg-ink p-4 ${className}`}>
        <span className="font-display text-4xl text-chartreuse">VOLTA</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={1600}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function Head({
  kicker,
  title,
  index,
  tone = "light",
}: {
  kicker: string;
  title: string;
  index: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={`mb-8 flex items-end justify-between gap-4 border-b pb-3 ${dark ? "border-cream/30" : "border-ink"}`}>
      <div>
        <p className={`text-xs font-medium tracking-widest ${dark ? "text-chartreuse" : "text-vermilion"}`}>{kicker}</p>
        <h2 className={`mt-1 text-4xl font-black tracking-tight ${dark ? "text-cream" : "text-ink"}`}>{title}</h2>
      </div>
      <span aria-hidden className={`font-display text-4xl leading-none ${dark ? "text-cream/30" : "text-ink/25"}`}>
        {index}
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-end gap-8 px-4 pt-8 pb-12 lg:grid-cols-12 lg:pt-12">
      <div className="lg:col-span-7">
        <p className="font-display text-2xl tracking-widest text-vermilion">VOLTA</p>
        <h1 className="mt-2 text-6xl font-black tracking-tight sm:text-8xl">伏特夜</h1>
        <p className="mt-4 max-w-xl text-lg">电力与网络，只开一夜。</p>
        <p className="mt-2 max-w-xl text-pretty text-muted">
          四个演讲，一场圆桌，一个只收全通的工作坊。二十二点清场，不延时。
        </p>
        <p className="mt-4 text-sm font-medium">
          {EVENT.when} · {EVENT.hours} · {EVENT.city}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#rsvp" className="inline-flex h-12 items-center bg-ink px-5 text-sm font-medium text-cream hover:bg-vermilion">
            锁定席位
          </a>
          <a href="#schedule" className="inline-flex h-12 items-center border border-ink px-5 text-sm font-medium hover:bg-ink hover:text-cream">
            看日程
          </a>
        </div>
      </div>
      <div className="relative lg:col-span-5">
        <div aria-hidden className="absolute -bottom-3 -left-3 hidden h-full w-full bg-chartreuse sm:block" />
        <Frame
          src="/event/hero.jpg"
          alt="电流仓内景：混凝土屋架、红色舞台光和黄绿工作灯"
          className="relative aspect-video w-full object-cover"
        />
      </div>
    </section>
  );
}

function Countdown({ held }: { held: TierId | null }) {
  const parts = useCountdown();
  const cells = [
    { label: "天", value: parts?.d ?? "000" },
    { label: "时", value: parts?.h ?? "00" },
    { label: "分", value: parts?.m ?? "00" },
    { label: "秒", value: parts?.s ?? "00" },
  ];
  return (
    <section id="countdown" className=" bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-chartreuse">距开场</p>
            <span aria-hidden className="font-display text-4xl leading-none text-cream/30">
              01
            </span>
          </div>
          <p className="mt-3 text-pretty text-lg">
            {EVENT.when}
            <br />
            {EVENT.hours.split("–")[0]} 广州时间 · {EVENT.place}
          </p>
          <p className="mt-4 text-sm text-cream/80">全通剩余 {remaining("access", held)} 席</p>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:col-span-8">
          {parts?.done ? (
            <p className="col-span-4 text-3xl font-black text-chartreuse">已到开场时间</p>
          ) : (
            cells.map((cell) => (
              <div key={cell.label}>
                <p
                  className={`font-black text-4xl tabular-nums sm:text-6xl ${parts ? "text-chartreuse" : "text-cream/20"}`}
                >
                  {cell.value}
                </p>
                <p className="mt-1 text-xs tracking-widest text-cream/70">{cell.label}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-ink bg-chartreuse text-ink" aria-hidden>
      <div className="marquee-track py-3">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex">
            {MARQUEE.map((item) => (
              <span key={`${copy}-${item}`} className="px-4 text-sm font-bold whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Schedule() {
  return (
    <section id="schedule" className="">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Head kicker="一天排完" title="日程" index="02" />
        <ol className="border-y border-ink">
          {SCHEDULE.map((item) => (
            <li key={`${item.time}-${item.title}`} className="grid gap-1 border-b border-line py-4 last:border-b-0 sm:grid-cols-12 sm:items-baseline sm:gap-4">
              <time dateTime={item.time} className="font-black text-vermilion tabular-nums sm:col-span-2">
                {item.time}
              </time>
              <p className="font-bold sm:col-span-3">{item.title}</p>
              <p className="text-sm text-muted sm:col-span-2">{item.place}</p>
              <p className="text-pretty sm:col-span-5">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section id="speakers" className=" bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Head kicker="四个人，各四十分钟" title="嘉宾" index="03" />
        <div className="grid gap-10">
          {SPEAKERS.map((speaker, index) => (
            <article key={speaker.id} className="grid gap-4 border-t border-ink pt-6 sm:grid-cols-12">
              <Frame
                src={speaker.image}
                alt={`${speaker.name}，${speaker.role}`}
                className="h-64 w-full object-cover object-top sm:col-span-4 sm:h-80"
              />
              <div className="sm:col-span-8">
                <p className="font-display text-3xl text-vermilion">0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{speaker.talk}</h3>
                <p className="mt-4 text-lg font-bold">{speaker.name}</p>
                <p className="text-sm text-muted">
                  {speaker.role} · {speaker.org}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tickets({
  held,
  selected,
  ready,
  onPick,
}: {
  held: TierId | null;
  selected: TierId;
  ready: boolean;
  onPick: (id: TierId) => void;
}) {
  return (
    <section id="tickets" className="">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Head kicker="余量按本机计算" title="票档" index="04" />
        <p className="mb-8 max-w-2xl text-pretty text-muted">
          下面是示意库存。提交报名后，只在这台设备上扣 1 席，不会产生订单。
        </p>
        <div className="grid gap-4 lg:grid-cols-3">
          {TIERS.map((tier) => {
            const left = remaining(tier.id, held);
            const hot = left <= 12;
            const chosen = !held && selected === tier.id;
            const locked = held === tier.id;
            let action = "用这个票档报名";
            if (!ready) action = "读取中";
            else if (locked) action = "已锁定";
            else if (held) action = "查看报名";
            else if (chosen) action = "当前选择 · 去报名";
            return (
              <article
                key={tier.id}
                className={`flex flex-col border-2 bg-paper p-5 ${chosen || locked ? "border-vermilion" : "border-ink"}`}
              >
                <div className="flex items-start justify-between gap-3 border-b border-dashed border-line pb-4">
                  <div>
                    <p className="font-display text-3xl tracking-wide">{tier.en}</p>
                    <p className="font-bold">{tier.name}</p>
                  </div>
                  <p className="text-right text-2xl font-black tabular-nums">{formatPrice(tier.price)}</p>
                </div>
                <p className="mt-4 text-sm">{tier.note}</p>
                <ul className="mt-4 grid gap-2">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm">
                      <span aria-hidden className="size-2 bg-vermilion" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className={hot ? "font-bold text-vermilion" : "text-muted"}>{hot ? `仅剩 ${left} 席` : `剩余 ${left} 席`}</span>
                    <span className="tabular-nums text-muted">
                      {left}/{tier.total}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-2 bg-line"
                    role="meter"
                    aria-label={`${tier.name}剩余席位`}
                    aria-valuemin={0}
                    aria-valuemax={tier.total}
                    aria-valuenow={left}
                  >
                    <div
                      className={`h-full ${hot ? "bg-vermilion" : "bg-ink"}`}
                      style={{ width: `${tier.total === 0 ? 0 : (left / tier.total) * 100}%` }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="mt-6 h-12 w-full bg-ink text-sm font-medium text-cream hover:bg-vermilion disabled:opacity-50"
                  disabled={!ready}
                  onClick={() => onPick(tier.id)}
                >
                  {action}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Zone({ className, title, meta }: { className: string; title: string; meta: string }) {
  return (
    <div className={`flex min-h-24 flex-col justify-between p-3 ${className}`}>
      <p className="font-bold">{title}</p>
      <p className="text-sm">{meta}</p>
    </div>
  );
}

function Venue() {
  return (
    <section id="venue" className=" bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Head kicker="示意平面，不是导航" title="场地" index="05" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Frame
            src="/event/venue.jpg"
            alt="傍晚的电流仓外立面，卷帘门半开"
            className="aspect-video w-full object-cover"
          />
          <div>
            <div className="grid grid-cols-2 gap-2" role="img" aria-label="电流仓平面：门厅、休息区、主舞台、西车间、吧台">
              <Zone className="col-span-2 min-h-32 bg-vermilion text-cream" title="主舞台" meta="演讲 / 圆桌 / 夜场" />
              <Zone className="bg-ink text-cream" title="门厅" meta="签到" />
              <Zone className="bg-chartreuse text-ink" title="休息区" meta="北墙咖啡" />
              <Zone className="bg-ink text-cream" title="西车间" meta="工作坊" />
              <Zone className="border border-ink bg-cream text-ink" title="吧台" meta="夜场" />
            </div>
            <div className="mt-6 flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0" aria-hidden />
              <div>
                <p className="font-bold">{EVENT.place}</p>
                <p className="text-sm text-muted">广州市白云区电流一路 7 号</p>
                <p className="mt-2 text-sm text-pretty text-muted">示意地址，没有接驳，也不提供导航。仓门 14:00 开，22:00 清场。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FIELD =
  "h-12 w-full border border-ink bg-paper px-3 text-base text-ink outline-none placeholder:text-muted";

function validate(draft: Draft) {
  const errors: Partial<Record<"name" | "email", string>> = {};
  if (draft.name.trim().length < 2) errors.name = "姓名至少 2 个字";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = "邮箱格式不对";
  return errors;
}

function Rsvp({
  rsvp,
}: {
  rsvp: ReturnType<typeof useRsvp>;
}) {
  const { record, draft, setDraft, ready, save, clear, storageNote } = rsvp;
  const [errors, setErrors] = useState<Partial<Record<"name" | "email", string>>>({});
  const [revoked, setRevoked] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const justSaved = useRef(false);

  useEffect(() => {
    if (justSaved.current && record) {
      justSaved.current = false;
      statusRef.current?.focus();
    }
  }, [record]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = validate(draft);
    setErrors(next);
    const first = (Object.keys(next) as Array<keyof typeof next>)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    justSaved.current = true;
    setRevoked(false);
    save(draft);
  }

  let body: ReactNode;
  if (!ready) {
    body = <p className="text-cream/80">正在读取这台设备上的报名记录。</p>;
  } else if (record) {
    const tier = tierById(record.tier);
    const when = new Intl.DateTimeFormat("zh-CN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Shanghai",
    }).format(new Date(record.at));
    body = (
      <div role="status" className="border border-chartreuse p-5">
        <p ref={statusRef} tabIndex={-1} className="text-sm font-medium text-chartreuse">
          报名已记下
        </p>
        <p className="mt-2 font-display text-5xl tracking-wide text-cream">{record.code}</p>
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-cream/70">姓名</dt>
            <dd className="text-lg font-bold">{record.name}</dd>
          </div>
          <div>
            <dt className="text-cream/70">票档</dt>
            <dd className="text-lg font-bold">
              {tier.name} · {formatPrice(tier.price)}
            </dd>
          </div>
          <div>
            <dt className="text-cream/70">邮箱</dt>
            <dd className="text-lg font-bold break-all">{record.email}</dd>
          </div>
          <div>
            <dt className="text-cream/70">时间</dt>
            <dd className="text-lg font-bold">{when}</dd>
          </div>
          {record.org ? (
            <div>
              <dt className="text-cream/70">单位</dt>
              <dd className="text-lg font-bold">{record.org}</dd>
            </div>
          ) : null}
          {record.note ? (
            <div className="sm:col-span-2">
              <dt className="text-cream/70">备注</dt>
              <dd className="text-lg">{record.note}</dd>
            </div>
          ) : null}
        </dl>
        <p className="mt-6 max-w-xl text-pretty text-sm text-cream/80">
          确认码存在这台设备里，刷新还在。没有邮件，也没有扣款。{tier.name}已在本机锁定 1 席。
        </p>
        {storageNote ? <p className="mt-3 text-sm text-chartreuse">{storageNote}</p> : null}
        <button
          type="button"
          className="mt-6 h-12 border border-cream px-5 text-sm text-cream hover:bg-cream hover:text-ink"
          onClick={() => {
            clear();
            setRevoked(true);
          }}
        >
          撤销这笔报名
        </button>
      </div>
    );
  } else {
    body = (
      <form noValidate onSubmit={onSubmit} className="grid gap-4">
        {revoked ? (
          <p role="status" className="text-sm text-chartreuse">
            已撤销。席位已释放，可以重新提交。
          </p>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm" htmlFor="name">
            姓名
            <input
              id="name"
              name="name"
              autoComplete="name"
              maxLength={40}
              value={draft.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              onChange={(event) => {
                setDraft({ ...draft, name: event.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              className={FIELD}
            />
            {errors.name ? (
              <span id="name-error" className="text-chartreuse">
                {errors.name}
              </span>
            ) : null}
          </label>
          <label className="grid gap-2 text-sm" htmlFor="email">
            邮箱
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={80}
              value={draft.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={(event) => {
                setDraft({ ...draft, email: event.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={FIELD}
            />
            {errors.email ? (
              <span id="email-error" className="text-chartreuse">
                {errors.email}
              </span>
            ) : null}
          </label>
        </div>
        <label className="grid gap-2 text-sm" htmlFor="org">
          单位（可选）
          <input
            id="org"
            name="organization"
            autoComplete="organization"
            maxLength={40}
            value={draft.org}
            onChange={(event) => setDraft({ ...draft, org: event.target.value })}
            className={FIELD}
          />
        </label>
        <fieldset className="grid gap-2">
          <legend className="text-sm">票档</legend>
          <div className="grid gap-2">
            {TIERS.map((tier) => {
              const on = draft.tier === tier.id;
              const left = remaining(tier.id, null);
              return (
                <label
                  key={tier.id}
                  className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 border px-3 py-2 ${
                    on ? "border-chartreuse bg-cream text-ink" : "border-cream/40 text-cream"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="tier"
                      value={tier.id}
                      checked={on}
                      onChange={() => setDraft({ ...draft, tier: tier.id })}
                      className="size-4 accent-vermilion"
                    />
                    <span className="font-bold">
                      {tier.name}
                      <span className="ml-2 font-normal">{formatPrice(tier.price)}</span>
                    </span>
                  </span>
                  <span className={`text-sm tabular-nums ${on ? "text-muted" : "text-cream/70"}`}>剩 {left}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <label className="grid gap-2 text-sm" htmlFor="note">
          <span className="flex items-baseline justify-between">
            备注（可选）
            <span className="tabular-nums text-cream/70">{draft.note.length}/160</span>
          </span>
          <textarea
            id="note"
            name="note"
            maxLength={160}
            rows={4}
            value={draft.note}
            onChange={(event) => setDraft({ ...draft, note: event.target.value })}
            className={`${FIELD} h-auto py-3`}
          />
        </label>
        {storageNote ? <p className="text-sm text-chartreuse">{storageNote}</p> : null}
        <button type="submit" className="h-12 bg-chartreuse text-sm font-bold text-ink hover:bg-cream">
          提交报名
        </button>
      </form>
    );
  }

  return (
    <section id="rsvp" className=" bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <Head kicker="只写在这台设备" title="报名" index="06" tone="dark" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-pretty text-cream/80">填姓名、邮箱和票档。提交后给你一个确认码，票档余量跟着减 1。</p>
          </div>
          <div className="lg:col-span-8">{body}</div>
        </div>
        <footer className="mt-16 border-t border-cream/30 pt-6 text-sm text-cream/70">
          <p>电流仓 · 伏特夜 · {EVENT.when}</p>
          <p className="mt-1">讲者、地址和余量都是示意。</p>
        </footer>
      </div>
    </section>
  );
}

export function VoltaPage() {
  const rsvp = useRsvp();

  function onPick(id: TierId) {
    if (!rsvp.record) rsvp.setTier(id);
    const node = document.getElementById("rsvp");
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <>
      <SiteNav />
      <main className="pt-28 lg:pt-20">
        <Hero />
        <Countdown held={rsvp.record?.tier ?? null} />
        <Marquee />
        <Schedule />
        <Speakers />
        <Tickets
          held={rsvp.record?.tier ?? null}
          selected={rsvp.draft.tier}
          ready={rsvp.ready}
          onPick={onPick}
        />
        <Venue />
        <Rsvp rsvp={rsvp} />
      </main>
    </>
  );
}
