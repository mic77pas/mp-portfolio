"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import AboutLink, { SectionLink } from "./AboutLink";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { AnimatePresence, motion } from "motion/react";
import { barIntro, navIntro } from "./headerIntro";

// The nav links, shared by the inline desktop list and the mobile menu panel
const navItems = (className) => [
  <AboutLink key="about" className={className}>
    about
  </AboutLink>,
  <SectionLink key="experience" id="experience" className={className}>
    experience
  </SectionLink>,
  <Link key="portfolio" href="/portfolio" className={className}>
    portfolio
  </Link>,
  <Link key="posts" href="/posts" className={className}>
    posts
  </Link>,
];

// Three bars that fold into an X while the menu is open
function MenuIcon({ open }) {
  const bar =
    "absolute left-0 h-[3px] w-full rounded-full bg-current transition-all duration-300 ease-out";
  return (
    <span aria-hidden className="relative block w-6 h-[18px]">
      <span className={`${bar} ${open ? "top-[7.5px] rotate-45" : "top-0"}`} />
      <span
        className={`${bar} top-[7.5px] ${open ? "opacity-0 scale-x-0" : ""}`}
      />
      <span
        className={`${bar} ${open ? "top-[7.5px] -rotate-45" : "top-[15px]"}`}
      />
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  // The header lives in the root layout, so it keeps its state across
  // navigations: close the mobile menu when the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // close the mobile menu on a tap outside the header or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* a solid bar across the full width of the screen: square along the
          top, round along the bottom, with the logo and links out at its
          ends. It slides down into place on page load and then stays put
          while the page scrolls. */}
      <motion.header
        {...barIntro}
        ref={headerRef}
        className={[
          "fixed inset-x-0 top-0 z-100 flex flex-col w-full",
          "rounded-b-[30px] md:rounded-b-[40px] site-header border-2 border-t-0 border-(--pal-heading)/80 bg-(--pal-surface)/60 day:bg-(--pal-surface)/80 backdrop-blur-md backdrop-saturate-150",
        ].join(" ")}
      >
        {/* tall enough for the logo's flip: halfway round it stands on end
            (50px tall on phones, 62px wider up), so the bar leaves ~10px
            above and below it */}
        <div className="flex flex-row items-center justify-between w-full h-[70px] md:h-[82px] shrink-0 px-5 md:px-6 lg:px-10">
          {/* the logo is an ambigram: flipping it on hover shows it reads the
              same. The shadow lives on the non-rotating link, so it's cast
              from the rotated logo and always falls below it. */}
          <Link
            href="/"
            className="header-ink group block filter-[drop-shadow(1px_2px_2px_rgba(0,0,0,0.8))]"
          >
            <Logo className="w-[50px] h-[26px] md:w-[62px] md:h-[32px] transition-transform duration-500 ease-in-out group-hover:rotate-180 group-hover:brightness-120" />
          </Link>

          {/* right end: the links (md up) or the menu button (phones), then
              the light/dark switch out at the edge */}
          <div className="flex items-center gap-3 md:gap-8">
            {/* md up: the links sit inline */}
            <nav className="hidden md:block">
              <ul className="font-minecraft flex gap-8 font-bold text-[15px] lg:text-[16px] text-(--pal-heading)">
                {navItems("nav-link nav-link-bright").map((item, i) => (
                  <motion.li key={item.key} {...navIntro(i)}>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* phones: a menu button that opens the bar out downwards into a
              panel holding the links */}
            <motion.button
              {...navIntro(0)}
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="header-ink md:hidden p-2 text-(--pal-title) filter-[drop-shadow(1px_2px_2px_rgba(0,0,0,0.8))] cursor-pointer"
            >
              <MenuIcon open={menuOpen} />
            </motion.button>

            {/* not .header-ink: the outline swamps its thin rays, so by day
                it's a plain icon in the palette's ink instead */}
            <ThemeToggle intro={navIntro(navItems("").length)} className="day:text-(--pal-ink)" />
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              // following a link (or the about scroll) closes the menu
              onClick={(e) => e.target.closest("a") && setMenuOpen(false)}
              className="md:hidden overflow-hidden"
            >
              <ul className="font-minecraft font-bold text-[15px] text-(--pal-heading) flex flex-col items-end px-5 md:px-6 -mt-1 pb-5">
                {/* each row spans the panel for an easy tap (.nav-link is
                    inline-block) */}
                {navItems(
                  "nav-link nav-link-bright w-full py-1.5 text-right",
                ).map((item) => (
                  <li key={item.key} className="w-full">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
