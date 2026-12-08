import { Fragment } from "react";
import Link from "next/link";

// Renders [label](url) markers in a string as links: site paths ("/...") as
// in-app links, anything else in a new tab.
export default function RichText({ text }) {
  const parts = String(text).split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    const [, label, href] = m;
    const className =
      "text-(--pal-heading) underline decoration-(--pal-border) underline-offset-[3px] transition-colors hover:text-white hover:decoration-current";
    return href.startsWith("/") ? (
      <Link key={i} href={href} className={className}>
        {label}
      </Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  });
}
