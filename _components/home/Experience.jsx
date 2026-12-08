"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { workExperience, education } from "../../data/profile";
import { workExperience as rolePages } from "../../data/work";
import Reveal from "../Reveal";
import ScrambleText from "../../src/components/ScrambleText";
import { useArriveAt } from "../AboutLink";

// the /work/<slug> case study for a role, if it has one (matched by company)
const pageFor = (company) => rolePages.find((r) => r.company === company);

const tabs = [
  { id: "work", label: "Work", items: workExperience },
  { id: "education", label: "Education", items: education },
];

// logo (opens the org's site) | title + org | date, with the work summary or
// the course names underneath. A role with a case-study page is one big
// link: the title's ::after stretches over the whole row (the logo sits
// above it, still its own link), and a faint arrow slides in beside the
// title on hover or keyboard focus.
function Entry({ entry }) {
  const { title, company, date, logo, logoZoom, href, summary, courses = [] } = entry;
  const role = pageFor(company);
  const Name = role ? Link : "span";

  return (
    <div className="group relative w-full">
      <div className="flex items-center gap-[10px] w-full">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${company} website`}
          // the same 1.5px outline ring on every logo (near-black at night,
          // the deep green by day); logos with their own ring baked in are
          // zoomed so it sits just outside the circle (logoZoom, profile.js)
          className="relative z-10 size-[44px] shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#141414] day:border-[#1f3a1b] bg-white transition-transform duration-200 hover:scale-110"
        >
          <Image
            src={logo}
            alt=""
            fill
            sizes="44px"
            className="object-cover"
            style={logoZoom ? { transform: `scale(${logoZoom})` } : undefined}
          />
        </a>

        <div className="flex flex-1 min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          {/* phones wrap long titles rather than cutting them off */}
          <Name
            {...(role ? { href: `/work/${role.slug}` } : {})}
            className={`flex flex-col gap-[3px] font-minecraft text-[15px] leading-tight sm:leading-none text-(--ui-strong) min-w-0 max-w-full ${
              role
                ? "outline-none after:absolute after:-inset-1.5 after:rounded-[8px] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-(--ui-accent)"
                : ""
            }`}
          >
            <span className="flex items-center gap-1.5 min-w-0 max-w-full">
              <span className="font-bold [overflow-wrap:anywhere] sm:truncate">{title}</span>
              {role && (
                <ArrowRight
                  size={14}
                  aria-hidden
                  className="shrink-0 opacity-0 -translate-x-1 transition duration-200 group-hover:opacity-60 group-hover:translate-x-0 group-focus-within:opacity-60 group-focus-within:translate-x-0 motion-reduce:transition-none"
                />
              )}
            </span>
            <span className="[overflow-wrap:anywhere] sm:truncate">{company}</span>
          </Name>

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

  // arriving from a role page's "All experience" (/#experience)
  useArriveAt("experience");

  return (
    // id: the role pages' "All experience" link comes back to /#experience
    <section id="experience" className="flex flex-col gap-5 w-full scroll-mt-28">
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
