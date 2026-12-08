"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaLinkedinIn, FaRegEnvelope } from "react-icons/fa";
import Hold from "../posts/Hold";
import posts from "../../data/posts";

const panel =
  "border-2 border-(--ui-border) rounded-[12px] shadow-[0px_4px_0px_var(--ui-shadow)]";

// newest post (the list is sorted oldest first)
const latest = posts.at(-1);

// The three newest posts with a real photo (logos shown whole on a
// background, like Avante's, don't read as snapshots), oldest first so the
// newest is drawn last, on top
const snaps = posts
  .filter((p) => p.photos?.[0] && !p.photos[0].fit)
  .slice(-3)
  .map((p) => ({ id: p.id, ...p.photos[0] }));

// resting and hovered spread of the polaroid pile, back to front
const SPREAD = [
  { x: "-42px", y: "6px", r: "-11deg", hx: "-74px", hy: "2px", hr: "-15deg" },
  { x: "40px", y: "10px", r: "9deg", hx: "72px", hy: "6px", hr: "13deg" },
  { x: "0px", y: "0px", r: "-2deg", hx: "0px", hy: "-8px", hr: "1deg" },
];

// a few holds bolted to the card, as wall texture behind the photos
const HOLDS = [
  { shape: 0, color: "pink", rotate: 20, seed: 3, cls: "-left-3 top-10 size-12" },
  { shape: 3, color: "blue", rotate: -30, seed: 5, cls: "right-4 top-3 size-9" },
  { shape: 1, color: "orange", rotate: 8, seed: 7, cls: "-right-3 bottom-20 size-12" },
  { shape: 2, color: "yellow", rotate: 0, seed: 2, cls: "left-8 bottom-16 size-7" },
];

// Home profile row, right column: a preview of the /posts climbing wall,
// and a small contact card under it
export default function PostsPreviewCard() {
  return (
    <>
      <Link
        href="/posts"
        aria-label={`Posts: the climbing wall, ${posts.length} posts`}
        className={`${panel} group relative flex min-h-[220px] flex-col overflow-hidden bg-(--ui-card) p-[14px] outline-none transition-colors duration-300 hover:bg-(--ui-card-hover) focus-visible:ring-2 focus-visible:ring-(--ui-accent)`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-45">
          {HOLDS.map((h) => (
            <div key={h.seed} className={`absolute ${h.cls}`}>
              <Hold shape={h.shape} color={h.color} rotate={h.rotate} seed={h.seed} />
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between gap-2">
          <span className="font-minecraft font-bold text-[14px] leading-none tracking-[1.5px] text-(--ui-text)">
            POSTS
          </span>
          <span className="rounded-full border border-(--ui-accent)/60 bg-(--ui-inset) px-2 py-1 font-minecraft text-[11px] leading-none text-(--ui-muted)">
            {posts.length} holds
          </span>
        </div>

        {/* the polaroid pile; fans out on hover */}
        <div aria-hidden className="relative my-3 flex-1 min-h-[130px]">
          {snaps.map((s, i) => {
            const p = SPREAD[SPREAD.length - snaps.length + i];
            return (
              <div
                key={s.id}
                style={{
                  "--x": p.x,
                  "--y": p.y,
                  "--r": p.r,
                  "--hx": p.hx,
                  "--hy": p.hy,
                  "--hr": p.hr,
                }}
                className="absolute left-1/2 top-1/2 w-[96px] -ml-[48px] -mt-[62px] bg-[#f3f1ea] p-[5px] pb-[18px] shadow-[0px_6px_10px_rgba(0,0,0,0.5)] translate-x-(--x) translate-y-(--y) rotate-(--r) transition-[translate,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-(--hx) group-hover:translate-y-(--hy) group-hover:rotate-(--hr) motion-reduce:transition-none"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#2a2f2a]">
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                    style={s.position ? { objectPosition: s.position } : undefined}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-minecraft font-bold text-[17px] leading-tight text-(--ui-strong)">
              The climbing wall
            </span>
            <span className="truncate text-[13px] leading-snug text-(--ui-muted)">
              Latest: {latest.title}, {latest.date}
            </span>
          </div>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border-2 border-(--ui-border) bg-(--ui-panel) text-(--ui-accent) transition-colors group-hover:bg-(--ui-hover) group-hover:text-(--ui-strong)">
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>

      <div className={`${panel} flex flex-col gap-3 bg-(--ui-panel) p-[14px]`}>
        <span className="font-minecraft font-bold text-[14px] leading-none tracking-[1.5px] text-(--ui-text)">
          SAY HI
        </span>
        <div className="grid grid-cols-2 gap-2">
          <a
            href="mailto:mic77p@gmail.com"
            className="flex h-9 items-center justify-center gap-2 rounded-[8px] border border-(--ui-accent) bg-(--ui-inset) font-minecraft font-bold text-[13px] leading-none text-(--ui-accent) transition-colors hover:bg-(--ui-hover) hover:text-(--ui-strong)"
          >
            <FaRegEnvelope size={13} aria-hidden />
            Email
          </a>
          <a
            href="https://linkedin.com/in/michaelpasyechnyk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center justify-center gap-2 rounded-[8px] border border-(--ui-accent) bg-(--ui-inset) font-minecraft font-bold text-[13px] leading-none text-(--ui-accent) transition-colors hover:bg-(--ui-hover) hover:text-(--ui-strong)"
          >
            <FaLinkedinIn size={13} aria-hidden />
            LinkedIn
          </a>
        </div>
      </div>
    </>
  );
}
