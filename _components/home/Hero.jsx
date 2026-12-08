"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  motionValue,
  useMotionValue,
  useTransform,
} from "motion/react";
import { Caveat_Brush } from "next/font/google";
import TypingSentence from "../TypingSentence";
import SplitText from "../../src/components/SplitText";
import { heroIcons } from "../../data/profile";
import { scrollToAbout } from "../AboutLink";

// stands in when the hero is rendered without a HeroStage
const still = motionValue(0);

const caveat = Caveat_Brush({
  subsets: ["latin"],
  weight: ["400"],
});

const iconContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
      staggerDirection: 1,
    },
  },
};

const iconItem = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },
};

function IconLink({ href, img, lightImg, hoverImg, label, imgClassName = "" }) {
  return (
    <motion.div
      className="relative flex flex-col items-center w-24 md:w-[127px] group"
      variants={iconItem}
    >
      {/* soft dark shadow at night; by day the page's hard deep-green drop */}
      <div className="relative size-[70px] md:size-[84px] rounded-full shadow-[0px_4px_4px_rgba(0,0,0,0.5)] day:shadow-[0px_3px_0px_#1f3a1b] transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:scale-105">
        <Link href={href} target="_blank" rel="noopener noreferrer">
          {/* the olive coin at night, its sage version by day; both swap
              to the full-colour logo on hover */}
          <Image
            src={img}
            alt=""
            fill
            className={`transition-opacity duration-200 opacity-100 group-hover:opacity-0 day:opacity-0 ${imgClassName}`}
          />
          {lightImg && (
            <Image
              src={lightImg}
              alt=""
              fill
              className="transition-opacity duration-200 opacity-0 day:opacity-100 day:group-hover:opacity-0"
            />
          )}
          <Image
            src={hoverImg}
            alt=""
            fill
            className="transition-opacity duration-200 opacity-0 group-hover:opacity-100"
          />
        </Link>
      </div>

      {/* absolutely placed so the hidden label doesn't push the hero off-centre */}
      <p className="absolute top-full mt-2 w-max max-w-[160px] font-minecraft text-[16px] text-center text-[#dbe0db] day:text-[#2f4729] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
        {label}
      </p>
    </motion.div>
  );
}

// `progress` runs 0 -> 1 as the page content slides up over the hero (see
// HeroStage), leaving `rise` pixels of it covered: the typing line, circles
// and scroll hint fade away and the name glides up to the middle of the
// banner that's left showing.
export default function Hero({ progress = still, rise = null }) {
  const ref = useRef(null);
  const nameRef = useRef(null);
  const shift = useMotionValue(0);

  // Where the name has to travel: from its place in the full-screen hero to
  // dead centre between the header's bottom edge and the sheet's resting top
  // edge. Measured from the real elements on every size change (window,
  // header, the name re-wrapping or its pixel font loading in), so the
  // banner reads the same on every screen.
  useEffect(() => {
    if (rise == null) return;
    const hero = ref.current;
    const name = nameRef.current;
    if (!hero || !name) return;
    const header = document.querySelector("header");
    const measure = () => {
      // layout position within the hero (offsets ignore the y transform)
      let top = 0;
      for (let el = name; el && el !== hero; el = el.offsetParent)
        top += el.offsetTop;
      const centre = top + name.offsetHeight / 2;
      const headerBottom = header ? header.offsetHeight : 82;
      const bannerBottom = hero.offsetHeight - rise;
      shift.set(Math.min(0, (headerBottom + bannerBottom) / 2 - centre));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    ro.observe(name);
    if (header) ro.observe(header);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [rise, shift]);

  // updates as soon as either changes, so a resize at the banner position
  // re-centres the name straight away
  const nameY = useTransform([progress, shift], ([p, s]) => p * s);
  const restOpacity = useTransform(progress, [0, 0.45], [1, 0]);
  const restY = useTransform(progress, [0, 0.45], [0, -24]);
  const restPointer = useTransform(progress, (p) =>
    p > 0.3 ? "none" : "auto",
  );
  const arrowOpacity = useTransform(progress, [0, 0.12], [1, 0]);

  // the name's "pass-itch-nick" hover note only works at the top, before the
  // page content starts rising. Driven straight from the scroll value into
  // CSS variables (not React state: that would update this component while
  // HeroStage renders, e.g. when arriving at /#experience jumps the scroll)
  const namePointer = useTransform(progress, (p) => (p < 0.02 ? "auto" : "none"));
  const nameCursor = useTransform(progress, (p) => (p < 0.02 ? "pointer" : "default"));

  return (
    <section
      ref={ref}
      data-hero
      // lvh, not svh: the full screen height, so on phones the hero still
      // fills the screen behind a translucent or retracting browser toolbar
      className="relative w-full h-lvh min-h-[600px] overflow-hidden flex items-center justify-center px-6 md:px-[110px] bg-[#242524]"
    >
      <div className="absolute inset-0 pointer-events-none">
        {/* day and night (moonlight and fireflies) waterfalls, crossfading
            with the theme. Each image is attached only once its mode has
            been used, then stays, so the fade plays both ways (.hero-day /
            .hero-night in globals.css) */}
        <div className="hero-day absolute inset-0 bg-cover bg-center" />
        <div className="hero-night absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-700 night:opacity-100" />
      </div>
      {/* the veil over the backdrop: a thin sage-paper haze by day (enough
          of the greenery shows through), a faint neutral grey at night that
          lifts the blacks a touch without tinting the firefly-lit colours */}
      <div className="absolute inset-0 bg-[#eef2ea]/10 night:bg-[#2b2f2c]/20 transition-colors duration-700 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_-30px_33.4px_0px_rgba(0,0,0,0.31)]" />

      <div className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex flex-col items-center text-center gap-3 md:gap-4"
        >
          <motion.div
            ref={nameRef}
            data-hero-name
            style={{ y: nameY, "--name-pe": namePointer, "--name-cursor": nameCursor }}
            // phones: never hoverable; md up: only while at the top
            className="relative inline-block group pointer-events-none md:[pointer-events:var(--name-pe)] [cursor:var(--name-cursor)]"
          >
            <SplitText
              text="Michael Pasyechnyk"
              // by day: near-white with a 2px deep-green pixel outline all
              // round plus the blocky drop shadow, so it holds its edge over
              // the white water and mist (tried and dropped: the drop plus a
              // broad soft glow, 0 0 18px / 0 4px 44px rgba(18,36,16,.5)).
              // SplitText clips to its box (overflow-hidden, for the letters
              // rising in), so the padding (cancelled by the negative
              // margins) gives the outline and drop room not to be cut off
              // at the M's left edge, the k's right edge and below
              className="font-minecraft font-bold text-[50px] md:text-[64px] lg:text-[76px] leading-[1.1] text-[#b9ddb2] hover:text-[#d3ecce] day:text-[#f4fbef] day:hover:text-white transition duration-200 [text-shadow:0px_6px_0px_#040404] day:[text-shadow:2px_0_0_#1f3a1b,-2px_0_0_#1f3a1b,0_2px_0_#1f3a1b,0_-2px_0_#1f3a1b,2px_2px_0_#1f3a1b,-2px_2px_0_#1f3a1b,2px_-2px_0_#1f3a1b,-2px_-2px_0_#1f3a1b,0_5px_0_#1f3a1b] px-1 -mx-1 pb-2 -mb-2"
              delay={50}
              duration={1}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
            <div className="pointer-events-none absolute right-0 -top-10 md:-top-18 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out text-[#dbe0db] text-sm md:text-base flex items-center">
              <Image
                src="/arrowright.png"
                alt=""
                width="70"
                height="70"
                className="-rotate-1 mr-1 mt-7"
              />
              <span className={`${caveat.className} text-[40px] ml-1 mr-3`}>
                “pass-itch-nick”!
              </span>
              <Image
                src="/ukraine.png"
                alt="UA"
                width="30"
                height="30"
                className="rotate-2"
              />
            </div>
          </motion.div>

          {/* fades away as the page content rises over the hero */}
          <motion.div
            style={{
              opacity: restOpacity,
              y: restY,
              pointerEvents: restPointer,
            }}
            className="flex flex-col items-center gap-3 md:gap-4"
          >
            <TypingSentence />

            <motion.div
              className="flex flex-row justify-center items-start mt-1"
              variants={iconContainer}
              initial="hidden"
              animate="show"
            >
              {heroIcons.map((item) => (
                <IconLink key={item.label} {...item} />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint: bounces at the bottom of the hero, fades out as the
          page content starts rising */}
      <motion.div
        style={{ opacity: arrowOpacity }}
        // lifted by the toolbar's height (lvh - svh), so the arrow sits above
        // a phone's bottom browser bar rather than under it
        className="absolute bottom-[calc(100lvh-100svh+2rem)] left-1/2 -translate-x-1/2"
      >
        <motion.button
          type="button"
          aria-label="Scroll to about"
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 5, 0] }}
          transition={{
            opacity: { duration: 1, delay: 1.5 },
            y: { duration: 2.6, ease: "easeInOut", repeat: Infinity },
          }}
          className="block p-2 text-[#6a8366] hover:text-[#8dad8c] day:text-[#1f3a1b] day:hover:text-[#3b5634] transition-colors duration-200 filter-[drop-shadow(1px_2px_2px_rgba(0,0,0,0.8))] day:filter-none cursor-pointer"
        >
          {/* a wide, shallow chevron */}
          <svg
            viewBox="0 0 48 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-7 md:w-8 h-auto"
            aria-hidden
          >
            <polyline points="4 5 24 15 44 5" />
          </svg>
        </motion.button>
      </motion.div>
    </section>
  );
}
