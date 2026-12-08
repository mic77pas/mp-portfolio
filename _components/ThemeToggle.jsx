"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

const KEY = "theme";

// Light / dark switch. Dark ("forest night") is the default; the choice lives
// on <html data-theme> (switched before first paint by the inline script in
// src/app/layout.jsx, so a returning light-mode visitor never sees the dark
// page flash) and in localStorage. Styles react to it through the --ui-* /
// --pal-* tokens and the `night:` / `day:` variants (globals.css).
export default function ThemeToggle({ intro, className = "" }) {
  // true on the server and the first client render; synced after mount
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    const root = document.documentElement;
    // attach the backdrop for the mode we're entering (see .hero-night /
    // .hero-day in globals.css)
    if (next) root.dataset.nightReady = "";
    else root.dataset.dayReady = "";
    root.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem(KEY, next ? "dark" : "light");
    } catch {}
  };

  return (
    <motion.button
      {...intro}
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={dark}
      // just the icon: no ring or fill; it brightens on hover like the links
      className={`group relative grid size-9 place-items-center text-(--pal-heading) transition-[color,filter] hover:brightness-125 cursor-pointer ${className}`}
    >
      {/* both icons are always rendered and swapped by the night: variant,
          so the right one shows before hydration too */}
      <Sun
        size={21}
        aria-hidden
        className="col-start-1 row-start-1 transition-all duration-500 ease-out night:-rotate-90 night:scale-50 night:opacity-0 motion-reduce:transition-none"
      />
      <Moon
        size={20}
        aria-hidden
        className="col-start-1 row-start-1 rotate-90 scale-50 opacity-0 transition-all duration-500 ease-out night:rotate-0 night:scale-100 night:opacity-100 motion-reduce:transition-none"
      />
    </motion.button>
  );
}
