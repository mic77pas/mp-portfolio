import { skillIcons } from "../data/skillIcons";

// a brand colour too pale to show on the light-mode pill (Next.js, Vercel...)
export function isWhiteish(hex) {
  if (typeof hex !== "string" || hex[0] !== "#") return false;
  const h = hex.length === 4 ? hex.slice(1).replace(/./g, (c) => c + c) : hex.slice(1);
  const n = parseInt(h, 16);
  const L = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return L > 0.9;
}

// A skill pill. Dark at night; by day a light card in the current palette
// (sage on the home and role pages, the pastel blue / purple / orange on the
// portfolio sections), and a white brand icon takes the text colour instead.
export default function SkillBadge({ name, size = "md" }) {
  const skill = skillIcons[name];
  const Icon = skill?.icon;

  return (
    <span
      className={`
        inline-flex items-center align-middle
        rounded-lg border border-[#636363] bg-[#2b2c2b]
        text-white justify-center gap-2 w-fit h-7
        day:border-(--pal-border) day:bg-(--pal-surface) day:text-(--pal-heading)
        transition-all duration-200
        hover:brightness-110 hover:scale-105 day:hover:brightness-95
        ${size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"}
      `}
    >
      {Icon && (
        <Icon
          size={size === "sm" ? 14 : 16}
          color={skill.color}
          className={isWhiteish(skill.color) ? "day:text-(--pal-heading)!" : undefined}
        />
      )}
      <span>{name}</span>
    </span>
  );
}
