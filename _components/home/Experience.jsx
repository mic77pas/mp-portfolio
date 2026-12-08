"use client";

import { useState } from "react";
import Image from "next/image";
import { workExperience, education } from "../../data/profile";
import Reveal from "../Reveal";
import ScrambleText from "../../src/components/ScrambleText";

const tabs = [
  { id: "work", label: "Work", items: workExperience },
  { id: "education", label: "Education", items: education },
];

// logo (opens the org's site) | title + org | date, with the work summary or
// the course names underneath
function Entry({ entry }) {
  const { title, company, date, logo, href, summary, courses = [] } = entry;

  return (
    <div className="w-full">
      <div className="flex items-center gap-[10px] w-full">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${company} website`}
          className="relative size-[44px] shrink-0 overflow-hidden rounded-full transition-transform duration-200 hover:scale-110"
        >
          <Image src={logo} alt="" fill sizes="44px" className="object-cover" />
        </a>

        <div className="flex flex-1 min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          {/* phones wrap long titles rather than cutting them off */}
          <span className="flex flex-col gap-[3px] font-minecraft text-[15px] leading-tight sm:leading-none text-(--ui-strong) min-w-0 max-w-full">
            <span className="font-bold [overflow-wrap:anywhere] sm:truncate">{title}</span>
            <span className="[overflow-wrap:anywhere] sm:truncate">{company}</span>
          </span>

          <span className="font-minecraft font-bold text-[12px] md:text-[14px] leading-none text-(--ui-strong) whitespace-nowrap">
            {date}
          </span>
        </div>
      </div>

      {summary && (
        <p className="ml-[54px] mt-2 font-minecraft text-[14px] leading-snug text-(--ui-text) [overflow-wrap:anywhere]">
          {summary}
        </p>
      )}

      {courses.length > 0 && (
        <ul className="ml-[54px] mt-2 flex flex-col gap-1.5">
          {courses.map((c) => (
            <li
              key={c}
              className="flex gap-3 font-minecraft text-[14px] leading-snug text-(--ui-text)"
            >
              <span className="text-(--ui-muted) leading-snug">⯀</span>
              <span className="min-w-0 [overflow-wrap:anywhere]">{c}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Experience() {
  const [tab, setTab] = useState("work");
  const active = tabs.find((t) => t.id === tab);

  return (
    <section className="flex flex-col gap-5 w-full">
      <ScrambleText
        as="h2"
        text="Experience"
        className="font-minecraft font-bold text-[20px] text-(--ui-accent)"
      />

      <Reveal className="flex flex-col gap-3 w-full">
        {/* Work / Education switch with a sliding highlight */}
        <div
          role="tablist"
          aria-label="Experience type"
          className="relative grid grid-cols-2 rounded-[12px] border-2 border-(--ui-border) bg-(--ui-panel) p-1 shadow-[0px_4px_0px_var(--ui-shadow)]"
        >
          <span
            aria-hidden
            // flat (no drop shadow), so it sits evenly in the bar
            className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-[8px] bg-(--ui-border) transition-transform duration-300 ease-out ${tab === "work" ? "translate-x-0" : "translate-x-full"}`}
          />
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative cursor-pointer py-3 font-minecraft font-bold text-[14px] md:text-[16px] leading-none transition-colors duration-200 ${tab === t.id ? "text-(--ui-card)" : "text-(--ui-text) hover:text-(--ui-strong)"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          className="flex flex-col gap-5 w-full rounded-[12px] border-2 border-(--ui-border) bg-(--ui-card) p-3 md:p-4 shadow-[0px_4px_0px_var(--ui-shadow)]"
        >
          {active.items.map((entry, i) => (
            <Reveal key={`${tab}-${entry.company}`} delay={0.08 * (i + 1)} y={16}>
              <Entry entry={entry} />
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
