"use client";

import { useLayoutEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToY } from "../src/lib/lenis";

export function scrollToAbout({ instant = false } = {}) {
  const about = document.getElementById("about");
  if (!about) return;

  // Home page: the About row is in place once the content has slid up over
  // the hero by `rise` pixels (see HeroStage), leaving the hero as a banner
  const stage = about.closest("[data-stage]");
  if (stage?.dataset.rise) {
    scrollToY(Number(stage.dataset.rise), { instant });
    return;
  }

  // On the home page the content sits pinned under the hero until the hero
  // has been scrolled away, so scrollIntoView sees #about as already in view.
  // Its resting position is the hero's height plus its offset in the content.
  const content = about.closest("[data-hero-content]");
  const spacer = document.querySelector("[data-hero-spacer]");
  if (!content || !spacer) {
    const margin = parseFloat(getComputedStyle(about).scrollMarginTop) || 0;
    scrollToY(about.getBoundingClientRect().top + window.scrollY - margin);
    return;
  }

  // The About row sits centred in a full-screen block at the top of the
  // content; aim for that block (no scroll margin), so About lands centred.
  const target = about.closest("[data-about-screen]") ?? about;

  // the content is scaled down (from its top edge) while the hero is up, so
  // undo that to get the at-rest offset
  const contentRect = content.getBoundingClientRect();
  const scale = contentRect.width / content.offsetWidth || 1;
  const offset = (target.getBoundingClientRect().top - contentRect.top) / scale;
  const margin =
    target === about
      ? parseFloat(getComputedStyle(about).scrollMarginTop) || 0
      : 0;
  scrollToY(spacer.offsetHeight + offset - margin);
}

// Scroll to a home-page section by id. About has its own resting position
// (the banner layout, above); any other section lands just under the fixed
// header (its scroll-margin-top). `instant` jumps rather than glides.
export function scrollToSection(id, { instant = false } = {}) {
  if (id === "about") return scrollToAbout({ instant });
  const el = document.getElementById(id);
  if (!el) return;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  scrollToY(el.getBoundingClientRect().top + window.scrollY - margin, { instant });
}

// Arriving on the home page with /#<id> (e.g. a role page's "All
// experience"): jump straight to the section rather than gliding down from
// the top. It jumps before first paint (layout effect, so the top of the
// page never flashes), then once more after the hero stage has measured
// itself, since that can shift the section a little; then the hash is
// dropped so a refresh starts back at the top. Call from the section.
export function useArriveAt(id) {
  useLayoutEffect(() => {
    if (window.location.hash !== `#${id}`) return;
    scrollToSection(id, { instant: true });
    const t = setTimeout(() => {
      scrollToSection(id, { instant: true });
      history.replaceState(history.state, "", "/");
    }, 150);
    return () => clearTimeout(t);
  }, [id]);
}

// Links to a section of the home page. Next's router doesn't reliably scroll
// to a hash (and ignores a hash that's already in the URL), so on the home
// page we scroll ourselves; elsewhere we navigate to /#<id> and the section
// scrolls itself into view on arrival (useArriveAt).
export function SectionLink({ id, children, ...props }) {
  const pathname = usePathname();

  return (
    <Link
      href={`/#${id}`}
      scroll={false}
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          scrollToSection(id);
        }
      }}
      {...props}
    >
      {children}
    </Link>
  );
}

export default function AboutLink(props) {
  return <SectionLink id="about" {...props} />;
}
