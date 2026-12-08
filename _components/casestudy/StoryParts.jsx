"use client";

// Client pieces of the "story" case-study layout (Blocks.jsx, variant
// "story"): the contents rail that follows the reader, the pixel icon beside
// each section label, and the tabbed product showcase.

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BlocksIcon,
  FunnelIcon,
  SearchIcon,
  TerminalIcon,
  TrendingUpIcon,
  UserIcon,
} from "raster-react";

const ICONS = {
  user: UserIcon,
  blocks: BlocksIcon,
  funnel: FunnelIcon,
  search: SearchIcon,
  terminal: TerminalIcon,
  trending: TrendingUpIcon,
};

export function StoryIcon({ name }) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon size={18} strokeWidth={1} radius={1} aria-hidden className="shrink-0" />;
}

// Sticky contents list (lg up) that marks the section being read
export function StoryRail({ items, skip }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!sections.length) return;
    // the active section is the last one whose top has passed a line a
    // third of the way down the screen
    const update = () => {
      const line = window.innerHeight / 3;
      let current = sections[0].id;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    // full height of its column, so the list inside has room to stick
    <nav aria-label="Contents" className="hidden h-full lg:block">
      <div className="sticky top-28 flex flex-col gap-4">
        <span className="font-minecraft text-[12px] uppercase tracking-[1.5px] text-(--pal-muted)">Contents</span>
        <ol className="flex flex-col border-l border-(--pal-border)/50">
          {items.map((item) => {
            const on = item.id === active;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`-ml-px block border-l-2 py-1.5 pl-3 text-[14px] leading-snug transition-colors ${
                    on
                      ? "border-(--pal-accent) text-(--pal-title)"
                      : "border-transparent text-(--pal-muted) hover:text-(--pal-text)"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ol>
        {skip && (
          <a
            href={`#${skip.id}`}
            className="font-minecraft text-[13px] text-(--pal-accent) transition-colors hover:text-(--pal-title)"
          >
            {skip.label} ↓
          </a>
        )}
      </div>
    </nav>
  );
}

// A product tour: tabs for each part of the app, one real screen at a time
export function Showcase({ items }) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="Parts of the app" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-(--pal-border)/50">
        {items.map((it, i) => (
          <button
            key={it.label}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === index}
            aria-controls="showcase-panel"
            onClick={() => setIndex(i)}
            className={`-mb-px cursor-pointer border-b-2 pb-2.5 font-minecraft text-[14px] transition-colors ${
              i === index
                ? "border-(--pal-accent) text-(--pal-title)"
                : "border-transparent text-(--pal-muted) hover:text-(--pal-text)"
            }`}
          >
            <span className="mr-1.5 text-(--pal-accent)">{String(i + 1).padStart(2, "0")}</span>
            {it.label}
          </button>
        ))}
      </div>

      <div id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${index}`} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-[17px] font-semibold leading-snug text-(--pal-title) md:text-[18px]">{item.title}</h3>
          <p className="max-w-[62ch] text-[15px] leading-[1.65] text-(--pal-text) md:text-[16px]">{item.body}</p>
        </div>
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={1440}
          height={900}
          sizes="(min-width: 1070px) 760px, 95vw"
          className="block h-auto w-full rounded-[10px] border border-(--pal-border)/60 shadow-[0px_10px_30px_rgba(0,0,0,0.45)]"
        />
      </div>
    </div>
  );
}
