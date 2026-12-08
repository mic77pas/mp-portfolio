"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "motion/react";
import Hero from "./Hero";

// space below the About row once it's in place (the space above it is the
// sheet's own top padding, which matches its side padding)
const PAD_BOTTOM = 20;
// the banner (below the header) never gets shorter than this, nor than the
// name plus NAME_ROOM above and below it, so the name always fits inside
const MIN_BANNER = 160;
const NAME_ROOM = 24;

// The home page's opening: the hero stays put while the page content (the
// About row and everything after it) slides up over it as a sheet, its top
// corners rounded. The sheet stops once the About row fits
// below what's left of the hero, which stays above it as a banner (like a
// social profile's header image); from there the banner and the sheet scroll
// on together as one page. The sheet keeps its rounded top corners.
//
// How: the hero is sticky inside a box exactly `rise` taller than the hero,
// so it holds still for the first `rise` pixels of scrolling, and the sheet
// is pulled up by `rise` to start right at the hero's bottom edge. `rise` is
// the About row's height plus padding, measured live.
export default function HeroStage({ children }) {
  const [rise, setRise] = useState(null);
  const riseRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const about = document.getElementById("about");
    const hero = document.querySelector("[data-hero]");
    const sheet = sheetRef.current;
    if (!about || !hero || !sheet) return;
    const headerEl = document.querySelector("header");
    const name = hero.querySelector("[data-hero-name]");
    const measure = () => {
      const header = headerEl ? headerEl.offsetHeight : 82;
      const nameH = name ? name.offsetHeight : 0;
      const minBanner = Math.max(MIN_BANNER, nameH + NAME_ROOM * 2);
      const padTop = parseFloat(getComputedStyle(sheet).paddingTop) || 0;
      const want = about.offsetHeight + padTop + PAD_BOTTOM;
      const most = hero.offsetHeight - header - minBanner;
      const r = Math.max(0, Math.round(Math.min(want, most)));
      riseRef.current = r;
      setRise(r);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(about);
    ro.observe(hero);
    if (name) ro.observe(name);
    if (headerEl) ro.observe(headerEl);
    return () => ro.disconnect();
  }, []);

  // 0 at the top of the page, 1 once the sheet has risen into place
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (y) =>
    riseRef.current ? Math.min(1, Math.max(0, y / riseRef.current)) : 0,
  );

  // before the first measurement: a sensible guess so the server render and
  // first paint are already close
  const r = rise ?? 520;

  return (
    <div data-stage data-rise={rise ?? undefined} className="relative w-full">
      <div
        className="relative w-full"
        style={{ height: `calc(max(100lvh, 600px) + ${r}px)` }}
      >
        <div className="sticky top-0 z-0 w-full">
          <Hero progress={progress} rise={rise} />
        </div>
      </div>

      {/* the shadow's negative spread keeps it to the top edge (falling on
          the hero), so none of it spills onto the footer below the sheet.
          Top padding matches the content's side padding (page.jsx). */}
      <div
        ref={sheetRef}
        className="relative z-10 w-full rounded-t-[36px] bg-(--pal-bg) pt-5 md:pt-6 shadow-[0px_-16px_32px_-16px_rgba(0,0,0,0.45)]"
        style={{ marginTop: -r }}
      >
        {children}
      </div>
    </div>
  );
}
