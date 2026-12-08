"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { LuBookOpen, LuSwords } from "react-icons/lu";
import { FaRegStar, FaShieldAlt } from "react-icons/fa";
import PhonePhoto from "./PhonePhoto";
import PostsPreviewCard from "./PostsPreviewCard";
import Reveal from "../Reveal";
import CountUp from "../CountUp";
import { scrollToAbout } from "../AboutLink";
import { profile } from "../../data/profile";

const STAT_ICONS = {
  STR: LuSwords,
  DEX: FaShieldAlt,
  INT: LuBookOpen,
  CHA: FaRegStar,
};

const DAY_MS = 24 * 60 * 60 * 1000;

// Wall-clock parts for `date` in `timeZone`, as plain numbers.
function zonedParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
  };
}

function computeStats(now) {
  const { birthday, timezone, wakeHour, sleepHour } = profile;
  const [bYear, bMonth, bDay] = birthday.split("-").map(Number);
  const today = zonedParts(now, timezone);

  // Level = age; EXP = how far through the current year of age
  const hadBirthday =
    today.month > bMonth || (today.month === bMonth && today.day >= bDay);
  const level = today.year - bYear - (hadBirthday ? 0 : 1);
  const lastYear = hadBirthday ? today.year : today.year - 1;
  const last = Date.UTC(lastYear, bMonth - 1, bDay);
  const next = Date.UTC(lastYear + 1, bMonth - 1, bDay);
  const todayUtc = Date.UTC(today.year, today.month - 1, today.day);
  const exp = Math.min(1, (todayUtc - last + DAY_MS / 2) / (next - last));

  // HP drains over the waking day; Online while there's HP left
  const hourNow = today.hour + today.minute / 60;
  const awake = hourNow >= wakeHour && hourNow < sleepHour;
  const hp = awake ? 1 - (hourNow - wakeHour) / (sleepHour - wakeHour) : 0;

  const time = now.toLocaleTimeString("en-US", {
    timeZone: timezone,
    hour: "numeric",
    minute: "2-digit",
  });

  return { level, exp, hp, online: awake, time };
}

const birthdayLabel = (() => {
  const [, m, d] = profile.birthday.split("-").map(Number);
  const month = new Date(2000, m - 1, 1).toLocaleString("en-US", {
    month: "long",
  });
  const suffix =
    d % 10 === 1 && d !== 11
      ? "st"
      : d % 10 === 2 && d !== 12
        ? "nd"
        : d % 10 === 3 && d !== 13
          ? "rd"
          : "th";
  return `${month} ${d}${suffix}`;
})();

// True once `ref` has arrived on screen: fully in view, or (when it's taller
// than the space below the banner) well up the screen; stays true after
// that. On the home page this is when the content has finished sliding up
// over the hero (see HeroStage).
function useArrived(ref) {
  const [cleared, setCleared] = useState(false);
  useEffect(() => {
    if (cleared) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const { top, bottom } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (top >= 0 && (bottom <= vh + 2 || top <= vh * 0.4)) setCleared(true);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ref, cleared]);
  return cleared;
}

// A stat bar that stays empty until `start`, then fills with a springy
// overshoot and a single shine sweeping across it
function Bar({ value, start = true, delay = 0 }) {
  const still = useReducedMotion();
  const pct = `${Math.round((value ?? 0) * 100)}%`;
  const go = start && value != null;
  return (
    <div className="h-[14px] w-full rounded-[18px] bg-(--ui-track) overflow-hidden">
      <motion.div
        className="relative h-full overflow-hidden rounded-[18px] bg-(--ui-border)"
        initial={{ width: 0 }}
        animate={{ width: go ? pct : 0 }}
        transition={
          still
            ? { duration: 0 }
            : { type: "spring", stiffness: 60, damping: 11, mass: 1, delay }
        }
      >
        <motion.span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-white/45 to-transparent"
          initial={{ x: "-120%" }}
          animate={go && !still ? { x: "320%" } : { x: "-120%" }}
          transition={{ duration: 0.9, ease: "easeInOut", delay: delay + 0.7 }}
        />
      </motion.div>
    </div>
  );
}

// a stat pill's entrance: drops in and pops to size, one after another
const pillIn = (start, i) => ({
  initial: { opacity: 0, y: 10, scale: 0.85 },
  animate: start
    ? { opacity: 1, y: 0, scale: 1 }
    : { opacity: 0, y: 10, scale: 0.85 },
  transition: {
    type: "spring",
    stiffness: 320,
    damping: 18,
    delay: 0.35 + i * 0.1,
  },
});

// the level number lands with a little bounce once it's counted up
const levelPop = (start) => ({
  initial: { scale: 1 },
  animate: start ? { scale: [1, 1.3, 1] } : { scale: 1 },
  transition: { duration: 0.5, ease: "easeOut", times: [0, 0.45, 1], delay: 1.1 },
});

const panel = "border-2 border-(--ui-border) rounded-[12px] shadow-[0px_4px_0px_var(--ui-shadow)]";

// Renders [label](url) markers in bio text as links
function BioText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a
        key={i}
        href={m[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-(--ui-link) transition-colors hover:text-(--ui-strong)"
      >
        {m[1]}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    );
  });
}

// Online/Offline pill. Offline shows a hover (or tap) note explaining it just
// means outside waking hours. `compact` is the smaller mobile-profile version.
function StatusPill({ stats, compact = false }) {
  const offline = stats && !stats.online;
  return (
    <div
      tabIndex={offline ? 0 : undefined}
      className={[
        "group relative border-2 flex items-center shrink-0 transition-colors duration-300 outline-none",
        compact
          ? "h-[26px] rounded-full gap-[6px] px-[9px]"
          : "h-[42px] rounded-[12px] gap-[10px] px-[12px] self-start w-full",
        offline
          ? "border-[#d65c5c] bg-[#1c1212] cursor-help"
          : "border-(--ui-border) bg-(--ui-card)",
      ].join(" ")}
    >
      <span
        className={`relative flex shrink-0 ${compact ? "size-[9px]" : "size-[14px]"}`}
      >
        {stats?.online && (
          <span className="absolute inset-0 rounded-full bg-(--ui-border)/70 animate-ping" />
        )}
        <span
          className={[
            "relative size-full rounded-full transition-colors",
            !stats
              ? "bg-[#5c645a]"
              : stats.online
                ? "bg-(--ui-accent)"
                : "bg-[#e06666]",
          ].join(" ")}
        />
      </span>
      <span
        className={[
          "font-minecraft font-bold leading-none transition-colors",
          compact ? "text-[12px]" : "text-[16px]",
          offline ? "text-[#f0a3a3]" : "text-(--ui-accent)",
        ].join(" ")}
      >
        {stats ? (stats.online ? "Online" : "Offline") : " "}
      </span>

      {offline && (
        <span
          role="tooltip"
          className={[
            "pointer-events-none absolute top-full z-30 mt-2 w-[220px] rounded-[10px] border-2 border-[#d65c5c] bg-[#1c1212] px-3 py-2 font-minecraft text-[12px] leading-snug text-[#f0c8c8] shadow-[0px_4px_0px_var(--ui-shadow)] opacity-0 -translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0",
            // the compact pill sits at the right edge on mobile, so open leftwards
            compact ? "-right-[2px]" : "-left-[2px]",
          ].join(" ")}
        >
          Zzz... it&apos;s {stats.time} in {profile.location}, outside my awake
          hours. I&apos;ll get back to you soon!
        </span>
      )}
    </div>
  );
}

// Mobile layout: an Instagram-style profile header. Round photo with the level
// badge, D&D stats in place of posts/followers/following, then name, status,
// HP/EXP, bio and action buttons.
function MobileProfile({ stats, cleared }) {
  const button =
    "flex h-9 items-center justify-center rounded-[8px] bg-(--ui-panel) font-minecraft font-bold text-[13px] leading-none text-(--ui-accent) transition-colors active:bg-(--ui-hover) hover:bg-(--ui-hover) hover:text-(--ui-strong)";

  return (
    <Reveal
      className={`${panel} md:hidden bg-(--ui-card) p-4 flex flex-col gap-4`}
    >
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <div className="rounded-full bg-linear-to-tr from-[#6a8366] via-(--ui-border) to-[#dfe9d9] p-[3px]">
            <div className="relative size-[88px] overflow-hidden rounded-full border-[3px] border-(--ui-card)">
              <Image
                src={profile.photo}
                alt="Michael climbing at Niagara Glen"
                fill
                sizes="320px"
                className="object-cover object-[52%_52%] scale-[3.2] origin-[50%_50%]"
              />
            </div>
          </div>
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[6px] border-2 border-(--ui-border) bg-(--ui-panel) px-1.5 py-[3px] font-minecraft font-bold text-[11px] leading-none text-(--ui-text) [text-shadow:0px_1px_0px_var(--ui-shadow)] day:[text-shadow:none]">
            LVL <CountUp value={stats?.level} start={cleared} />
          </span>
        </div>

        <div className="grid flex-1 grid-cols-4 gap-1 text-center min-w-0">
          {profile.stats.map(({ key, value }, i) => {
            const Icon = STAT_ICONS[key];
            return (
              <motion.div
                key={key}
                {...pillIn(cleared, i)}
                className="flex flex-col items-center gap-1"
              >
                <span className="font-minecraft font-bold text-[18px] leading-none text-(--ui-strong)">
                  <CountUp value={value} delay={0.35 + i * 0.1} start={cleared} />
                </span>
                <span className="flex items-center gap-1 text-(--ui-muted)">
                  {Icon && <Icon size={11} className="shrink-0" />}
                  <span className="font-minecraft font-bold text-[11px] leading-none">
                    {key}
                  </span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <span className="font-minecraft font-bold text-[16px] leading-tight text-(--ui-strong)">
            Michael Pasyechnyk
          </span>
          <span className="font-minecraft text-[12px] leading-tight text-(--ui-muted)">
            @{profile.handle} · {profile.tagline}
          </span>
        </div>
        <StatusPill stats={stats} compact />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="font-minecraft font-bold text-[11px] text-(--ui-strong)">
            HP
          </span>
          <Bar value={stats?.hp} start={cleared} />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-minecraft font-bold text-[11px] text-(--ui-strong)">
              EXP
            </span>
            <span className="font-minecraft text-[9px] text-(--ui-muted) truncate">
              Lvl. up on {birthdayLabel}!
            </span>
          </div>
          <Bar value={stats?.exp} start={cleared} delay={0.15} />
        </div>
      </div>

      <div className="flex flex-col gap-3 font-minecraft text-[14px] leading-snug text-(--ui-text)">
        {profile.bio.map((p) => (
          <p key={p}>
            <BioText text={p} />
          </p>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Link href="/posts" className={button}>
          See more
        </Link>
        <a href="mailto:mic77p@gmail.com" className={button}>
          Message
        </a>
      </div>
    </Reveal>
  );
}

export default function ProfileCard() {
  // Time-based values are computed client-side only to avoid hydration
  // mismatches between server and visitor clocks.
  const [stats, setStats] = useState(null);

  // the bars and numbers hold until this row has slid up into place
  const sectionRef = useRef(null);
  const cleared = useArrived(sectionRef);

  // arriving via /#about from another page: scroll once the page has laid out
  useEffect(() => {
    if (window.location.hash !== "#about") return;
    const id = setTimeout(() => {
      scrollToAbout();
      history.replaceState(history.state, "", "/");
    }, 100);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const update = () => setStats(computeStats(new Date()));
    update();
    const id = setInterval(update, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="grid grid-cols-1 md:grid-cols-[var(--phone-w)_1fr] xl:grid-cols-[var(--phone-w)_1fr_290px] gap-[14px] md:gap-x-[18px] w-full scroll-mt-28"
    >
      {/* phone mockup + stat panels on wider screens; social-profile layout
          on mobile */}
      <PhonePhoto
        src={profile.photo}
        alt="Michael climbing at Niagara Glen"
        caption={profile.photoCaption}
        timezone={profile.timezone}
        imageClassName="object-cover scale-[1.6] origin-[43%_54%]"
        // a fixed phone shape (255 x 472); the panels beside it stretch to
        // its height rather than the phone stretching to theirs
        className="hidden md:block md:aspect-[255/472] cursor-pointer outline-none"
      />
      <MobileProfile stats={stats} cleared={cleared} />

      <div className="hidden md:grid grid-rows-[auto_1fr] gap-[14px] min-w-0">
        <Reveal
          delay={0.1}
          className="grid grid-cols-1 sm:grid-cols-[151px_1fr] gap-[14px]"
        >
          <div className="grid grid-cols-2 gap-[14px] sm:flex sm:flex-col">
            <StatusPill stats={stats} />

            <div
              className={`${panel} bg-(--ui-panel) min-h-[84px] sm:flex-1 flex flex-col items-center justify-center font-minecraft font-bold text-(--ui-text) [text-shadow:0px_2px_0px_var(--ui-shadow)] day:[text-shadow:none]`}
            >
              <span className="text-[16px] leading-none tracking-[2.6px] pl-[2.6px]">
                LEVEL
              </span>
              <motion.span
                {...levelPop(cleared)}
                className="inline-block text-[32px] leading-none mt-2"
              >
                <CountUp value={stats?.level} duration={1.4} start={cleared} />
              </motion.span>
            </div>
          </div>

          <div
            className={`${panel} bg-(--ui-card) p-[14px] flex flex-col justify-between gap-3 min-w-0`}
          >
            <div className="grid grid-cols-2 gap-[18px]">
              <div className="flex flex-col gap-[10px]">
                <span className="font-minecraft font-bold text-[14px] text-(--ui-strong)">
                  HP
                </span>
                <Bar value={stats?.hp} start={cleared} />
              </div>
              <div className="flex flex-col gap-[10px]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-minecraft font-bold text-[14px] text-(--ui-strong)">
                    EXP
                  </span>
                  <span className="font-minecraft text-[10px] text-(--ui-muted) truncate">
                    Lvl. up on {birthdayLabel}!
                  </span>
                </div>
                <Bar value={stats?.exp} start={cleared} delay={0.15} />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-[14px]">
              {profile.stats.map(({ key, value }, i) => {
                const Icon = STAT_ICONS[key];
                return (
                  <motion.div key={key} {...pillIn(cleared, i)} className="min-w-0">
                  <div
                    className="h-[36px] rounded-[6px] border border-(--ui-accent) bg-(--ui-inset) flex items-center justify-between gap-2 px-3 min-w-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--ui-inset-hover) hover:shadow-[0px_3px_0px_var(--ui-shadow)]"
                  >
                    <span className="flex items-center gap-1.5 text-(--ui-muted)">
                      {Icon && <Icon size={15} className="shrink-0" />}
                      <span className="font-minecraft font-bold text-[14px] leading-none">
                        {key}
                      </span>
                    </span>
                    <span className="font-minecraft font-bold text-[15px] leading-none text-(--ui-accent)">
                      <CountUp value={value} delay={0.35 + i * 0.1} start={cleared} />
                    </span>
                  </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={0.2}
          className={`${panel} bg-(--ui-card) px-3 py-3 font-minecraft text-(length:--bio-size) text-(--ui-text) flex flex-col gap-[1.2em]`}
        >
          {profile.bio.map((p) => (
            <p key={p}>
              <BioText text={p} />
            </p>
          ))}
        </Reveal>
      </div>

      {/* posts preview + contact: a third column on wide screens, a row
          under the phone and stats below that */}
      <Reveal
        delay={0.3}
        className="hidden md:grid md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:grid-cols-1 xl:grid-rows-[1fr_auto] gap-[14px] min-w-0"
      >
        <PostsPreviewCard />
      </Reveal>
    </section>
  );
}
