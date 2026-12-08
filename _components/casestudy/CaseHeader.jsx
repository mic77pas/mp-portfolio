import { FaGithub } from "react-icons/fa";
import { IoLogoFigma } from "react-icons/io5";
import { FiExternalLink } from "react-icons/fi";
import Prose from "../Prose";
import SkillBadge from "../SkillBadge";
import RichText from "../RichText";
import { Facts } from "./Blocks";

// The header of every case study, in two parts:
//   CaseIntro  beside the hero media (the right half of the page's top
//              section from lg up): title, links out, the one-line intro and
//              the tools as icon pills
//   CaseMeta   role, team, timeline, status (or type and dates for a role)
//              and any outcome numbers: the head of the body article
//              (passed to Blocks as `head`)

const META_LABEL =
  "font-minecraft text-[12px] leading-none tracking-[1.5px] uppercase text-(--pal-muted)";

// each tool as a pill with its icon (data/skillIcons.js)
export function ToolPills({ tools, size = "sm" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tools.map((t) => (
        <li key={t}>
          <SkillBadge name={t} size={size} />
        </li>
      ))}
    </ul>
  );
}

const LINK_ICONS = {
  github: <FaGithub size={17} />,
  figma: <IoLogoFigma size={17} />,
  site: <FiExternalLink size={16} />,
};

export function CaseLinks({ links }) {
  if (!links?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="button-hover shrink-0 rounded-lg font-minecraft text-[14px] text-[#e4ecd9]"
        >
          {LINK_ICONS[l.icon] ?? LINK_ICONS.site} {l.label}
        </a>
      ))}
    </div>
  );
}

// staggered entrance, in step with the hero opening (.rise-in in globals.css)
export const rise = (seconds) => ({
  className: "rise-in",
  style: { "--rise-delay": `${seconds}s` },
});

// on a company's brand colour (work pages) the text turns white, like the
// home page's experience cards
const BRAND_TONE =
  "[--pal-title:#ffffff] [--pal-text:rgba(255,255,255,0.92)] [--pal-accent:rgba(255,255,255,0.78)] [--pal-muted:rgba(255,255,255,0.7)]";

export function CaseIntro({ title, eyebrow, intro, tools = [], links = [], tone }) {
  return (
    <header className={`flex flex-col gap-5 ${tone === "brand" ? BRAND_TONE : ""}`}>
      <div {...rise(0.3)} className="rise-in flex flex-col gap-4">
        {eyebrow && (
          <span className="font-minecraft text-[13px] leading-none text-(--pal-accent) md:text-[14px]">
            {eyebrow}
          </span>
        )}
        <h1 className="font-minecraft font-bold text-[30px] leading-none text-(--pal-title) [text-shadow:0px_4px_0px_#040404] day:[text-shadow:none] md:text-[40px]">
          {title}
        </h1>
      </div>
      {intro && (
        <div {...rise(0.45)}>
          <Prose as="p" lead>
            <RichText text={intro} />
          </Prose>
        </div>
      )}
      {tools.length > 0 && (
        <div {...rise(0.6)} className="rise-in flex flex-col gap-2">
          <span className={META_LABEL}>Tools</span>
          <ToolPills tools={tools} />
        </div>
      )}
      {links.length > 0 && (
        <div {...rise(0.72)}>
          <CaseLinks links={links} />
        </div>
      )}
    </header>
  );
}

// The head of a role's article, under its card (which already shows the
// title, company, dates and summary): the longer intro, then the type, the
// tools and the link out, then any outcome numbers
export function RoleDetails({ intro, type, tools = [], links = [], facts }) {
  return (
    <div className="flex flex-col gap-7">
      {intro && (
        <Prose as="p" lead>
          <RichText text={intro} />
        </Prose>
      )}
      <div className="flex flex-wrap items-end gap-x-10 gap-y-5">
        {type && (
          <div className="flex flex-col gap-1.5">
            <span className={META_LABEL}>Type</span>
            <span className="text-[15px] leading-snug text-(--pal-text)">{type}</span>
          </div>
        )}
        {tools.length > 0 && (
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className={META_LABEL}>Tools</span>
            <ToolPills tools={tools} />
          </div>
        )}
        <CaseLinks links={links} />
      </div>
      {facts?.length > 0 && <Facts block={{ items: facts }} />}
    </div>
  );
}

export function CaseMeta({ meta = [], facts }) {
  const rows = meta.filter((m) => m.value);
  if (!rows.length && !facts?.length) return null;

  return (
    <div className="flex flex-col gap-7">
      {rows.length > 0 && (
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map((m) => (
            <div key={m.label} className="flex flex-col gap-1.5">
              <dt className={META_LABEL}>{m.label}</dt>
              <dd className="text-[15px] leading-snug text-(--pal-text)">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {facts?.length > 0 && <Facts block={{ items: facts }} />}
    </div>
  );
}
