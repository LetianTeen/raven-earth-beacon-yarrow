import { useEffect, useState } from "react";
import { NAV } from "@/data/event";

export function SiteNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const nodes = NAV.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target.id) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const links = NAV.map((item) => {
    const on = active === item.id;
    return (
      <a
        key={item.id}
        href={`#${item.id}`}
        aria-current={on ? "location" : undefined}
        onClick={() => setActive(item.id)}
        className={`inline-flex h-11 shrink-0 items-center px-3 text-sm ${
          on ? "bg-ink text-cream" : "text-ink hover:bg-paper"
        }`}
      >
        {item.label}
      </a>
    );
  });

  return (
    <div className="fixed inset-x-0 top-0 z-50 border-b border-ink bg-cream">
      <div className="h-1 bg-chartreuse" />
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 lg:h-16">
        <a href="#top" className="shrink-0 font-display text-2xl leading-none tracking-wide text-vermilion">
          VOLTA
        </a>
        <nav aria-label="页面段落" className="nav-scroll hidden min-w-0 flex-1 gap-1 overflow-x-auto lg:flex">
          {links}
        </nav>
        <a href="#rsvp" className="ml-auto inline-flex h-11 shrink-0 items-center bg-vermilion px-3 text-sm font-medium text-cream lg:ml-0">
          报名
        </a>
      </div>
      <nav aria-label="页面段落" className="nav-scroll flex gap-1 overflow-x-auto px-2 pb-1 lg:hidden">
        {links}
      </nav>
    </div>
  );
}
