// The site-wide Lenis instance (set by <SmoothScroll />), so plain helpers
// like scrollToAbout can scroll through it instead of fighting it with
// window.scrollTo.
let instance = null;

export const setLenis = (lenis) => {
  instance = lenis;
};

export const getLenis = () => instance;

// Smooth-scrolls the page to a pixel offset, through Lenis when it's running.
// `instant` jumps straight there instead (e.g. arriving back on a section).
export function scrollToY(top, { instant = false } = {}) {
  if (instance) {
    // Lenis re-measures the page on a 250ms debounce, so right after a route
    // change it still clamps to the previous page's height
    instance.resize();
    instance.scrollTo(top, instant ? { immediate: true, force: true } : { duration: 1.4 });
  } else {
    window.scrollTo({ top, behavior: instant ? "instant" : "smooth" });
  }
}
