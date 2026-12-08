import Image from "next/image";
import Prose from "../Prose";
import RichText from "../RichText";
import SkillBadge from "../SkillBadge";
import { ModelGallery, ModelViewerBox } from "./media";
import { Showcase, StoryIcon, StoryRail } from "./StoryParts";
import { subprojectLists } from "../../data/projects";
import { publicFileExists, showMissingMedia } from "../../src/lib/publicFile";

// Renders a case study's `blocks`: the body of every project and work page,
// between the header and the next-project link. Pages differ by their data,
// not by hand-built layout (see docs/portfolio-design-direction.md).
//
// Block shapes (strings may contain [label](url) links):
//   text         { heading?, body: [paragraphs] }
//   list         { heading?, items: [strings] }
//   facts        { heading?, items: [{ value, label }] }
//   media        { heading?, src, alt, caption?, frame?: "plain" | "phone" }
//   compare      { heading?, left: { label, src, alt }, right: {...}, frame? }
//   featureGrid  { heading?, items: [{ title, body, src?, alt?, frame? }] }
//   projects     { heading?, items: [{ id, name, tagline?, status?, objective,
//                  team?, mine: [strings], note?, stack? }] }   (work pages)
//   decisions    { heading?, items: [{ title, body }] }
//   callout      { title?, body, tone?: "note" | "lesson" | "soon" }
//   process      { heading?, steps: [{ image, caption? }] }
//   subprojects  { heading?, list }   a key into subprojectLists
//   gallery      { images: [srcs], title }
//   viewer       { heading?, src }    the 3D model viewer
//   reflection   { summary?, learned?: [strings], differently?, next? }
//   showcase     { items: [{ label, title, body, src, alt }] }  tabbed product tour
//
// In the "story" layout any block may also carry `claim` (its section's
// point in one sentence) and `icon` (a pixel icon name, StoryParts.jsx).
//
// The blocks read as one article: a single panel (with the page's meta strip
// at its head), where each block is a numbered row, its heading in a left
// margin that stays in view while the row scrolls past, the content on the
// right and a hairline between rows. A block with no heading (a render
// gallery, an uncaptioned image) runs the full width.
//
// Images whose file isn't in public/ yet are left out of the built site, and
// shown as a labelled "screenshot needed" frame in development.

// the article panel, like the home page's experience cards
export const SEGMENT =
  "rounded-[20px] bg-(--pal-surface)/90 px-5 py-6 shadow-[0px_6px_0px_rgba(0,0,0,0.45)] md:px-10 md:py-9 day:border-2 day:border-[#1f3a1b] day:shadow-[0px_6px_0px_#1f3a1b]";

const ROW =
  "grid grid-cols-1 gap-y-4 py-7 md:grid-cols-[170px_minmax(0,1fr)] md:gap-x-12 md:py-9 first:pt-0 last:pb-0";
const RULE = "border-t border-(--pal-border)/45";

// a card inside a segment: flatter than the segment itself
// by day: a sage-paper card with the deep-green outline and hard drop
const INNER_CARD =
  "rounded-[12px] border border-(--pal-border)/50 bg-black/20 day:border-2 day:border-[#1f3a1b] day:bg-(--ui-card) day:shadow-[0px_4px_0px_#1f3a1b]";

// a block's content (its heading is the row's margin label)
function Section({ children, className = "" }) {
  return <div className={`flex flex-col gap-4 ${className}`}>{children}</div>;
}

function Paragraphs({ body }) {
  const paras = Array.isArray(body) ? body : [body];
  return (
    <Prose>
      {paras.map((p) => (
        <p key={p}>
          <RichText text={p} />
        </p>
      ))}
    </Prose>
  );
}

function Label({ children }) {
  return (
    <span className="font-minecraft text-[12px] leading-none tracking-[1.5px] uppercase text-(--pal-muted)">
      {children}
    </span>
  );
}

/* ---------- images ---------- */

const FRAME = {
  phone: "mx-auto w-full max-w-[280px] rounded-[26px]",
  plain: "w-full rounded-[10px]",
};

const hasShot = (src) => publicFileExists(src) || (showMissingMedia && !!src);

function Shot({ src, alt, frame = "plain" }) {
  if (!publicFileExists(src)) {
    if (!showMissingMedia) return null;
    return (
      <div
        className={`${FRAME[frame]} flex flex-col items-center justify-center gap-2 border-2 border-dashed border-(--pal-border) bg-(--pal-deep) p-5 text-center ${
          frame === "phone" ? "aspect-[9/19]" : "aspect-video"
        }`}
      >
        <span className="font-minecraft text-[13px] text-(--pal-heading)">Screenshot needed</span>
        <code className="break-all text-[12px] text-(--pal-muted)">public{src}</code>
        <span className="text-[12px] text-(--pal-muted)">{alt}</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={900}
      sizes={frame === "phone" ? "280px" : "(min-width: 1070px) 1040px, 95vw"}
      className={`${FRAME[frame]} block h-auto border-2 border-(--pal-border) bg-(--pal-deep)`}
    />
  );
}

function Media({ block, fig }) {
  if (!hasShot(block.src)) return null;
  return (
    <Section heading={block.heading}>
      <figure className="flex flex-col gap-3">
        <Shot {...block} />
        {block.caption && (
          <figcaption className="text-[14px] leading-snug text-(--pal-muted)">
            <span className="font-minecraft text-(--pal-accent)">Fig. {fig}</span> {block.caption}
          </figcaption>
        )}
      </figure>
    </Section>
  );
}

function Compare({ block }) {
  const { left, right, frame = "plain" } = block;
  if (!hasShot(left.src) || !hasShot(right.src)) return null;
  return (
    <Section heading={block.heading}>
      <div className="grid grid-cols-2 gap-4 md:gap-8">
        {[left, right].map((side) => (
          <figure key={side.label} className="flex flex-col gap-3">
            <figcaption className="text-center font-minecraft text-[13px] leading-none text-(--pal-muted) md:text-[14px]">
              {side.label}
            </figcaption>
            <Shot {...side} frame={frame} />
          </figure>
        ))}
      </div>
    </Section>
  );
}

function Process({ block }) {
  return (
    <Section heading={block.heading}>
      <ol className="grid grid-cols-1 items-start gap-x-5 gap-y-6 sm:grid-cols-2 md:gap-x-[54px]">
        {block.steps.map((step, i) => (
          <li key={`${step.image}-${i}`} className="flex flex-col gap-2">
            <Image
              src={step.image}
              alt={step.caption ?? `Step ${i + 1}`}
              width={1600}
              height={900}
              sizes="(min-width: 640px) 520px, 92vw"
              className="block h-auto w-full rounded-[8px]"
            />
            {step.caption && (
              <p className="text-[14px] leading-snug text-(--pal-text) md:text-[15px]">
                <span className="font-minecraft text-(--pal-accent)">{String(i + 1).padStart(2, "0")}</span> —{" "}
                {step.caption}
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- text ---------- */

function List({ block }) {
  return (
    <Section heading={block.heading}>
      <ul className="flex max-w-[68ch] flex-col gap-2.5">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-[1.6] text-(--pal-text) md:text-[17px]">
            <span aria-hidden className="mt-[0.55em] size-[7px] shrink-0 bg-(--pal-accent)" />
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Facts({ block }) {
  return (
    <Section heading={block.heading}>
      <dl className={`grid gap-[10px] sm:gap-[14px] ${block.items.length > 1 ? "grid-cols-3" : "max-w-[330px] grid-cols-1"}`}>
        {block.items.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col-reverse justify-end gap-2 border-l-2 border-(--pal-accent) py-1 pl-3 sm:pl-4"
          >
            <dt className="text-[13px] leading-snug text-(--pal-text) sm:text-[14px]">{fact.label}</dt>
            <dd className="font-minecraft font-bold text-[26px] leading-none text-(--pal-title) [text-shadow:0px_3px_0px_rgba(0,0,0,0.5)] day:[text-shadow:none] sm:text-[32px] md:text-[38px]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

// a callout has a coloured edge down its left side (its title is the label)
const CALLOUT_TONE = {
  note: "border-(--pal-border)",
  lesson: "border-(--pal-accent)",
  soon: "border-dashed border-(--pal-accent)",
};

function Callout({ block }) {
  return (
    <aside className={`border-l-4 pl-4 md:pl-5 ${CALLOUT_TONE[block.tone ?? "note"]}`}>
      <Paragraphs body={block.body} />
    </aside>
  );
}

function Decisions({ block }) {
  return (
    <Section heading={block.heading}>
      <ul className="flex max-w-[68ch] flex-col gap-6">
        {block.items.map((item) => (
          <li key={item.title} className="flex flex-col gap-1.5 border-l-2 border-(--pal-accent)/70 pl-4">
            <h3 className="text-[17px] font-semibold leading-snug text-(--pal-title) md:text-[18px]">
              {item.title}
            </h3>
            <Paragraphs body={item.body} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- groups ---------- */

function FeatureGrid({ block }) {
  return (
    <Section heading={block.heading}>
      <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
        {block.items.map((item) => (
          <li key={item.title} className={`flex flex-col gap-2 px-4 py-4 ${INNER_CARD}`}>
            <h3 className="font-minecraft font-bold text-[16px] leading-tight text-(--pal-heading) md:text-[17px]">
              {item.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-(--pal-text)">
              <RichText text={item.body} />
            </p>
            {item.src && hasShot(item.src) && (
              <div className="mt-2">
                <Shot src={item.src} alt={item.alt} frame={item.frame} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

// Several projects under one role, each keeping its objective, what the wider
// team did and what I did apart
function Projects({ block }) {
  return (
    <Section heading={block.heading}>
      <ol className="flex flex-col gap-[18px]">
        {block.items.map((project, i) => (
          <li
            key={project.id}
            id={project.id}
            className={`flex scroll-mt-28 flex-col gap-4 px-4 py-5 md:px-6 ${INNER_CARD}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div className="flex min-w-0 items-baseline gap-3">
                <span aria-hidden className="font-minecraft text-[14px] leading-none text-(--pal-muted)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex min-w-0 flex-col gap-2">
                  <h3 className="font-minecraft font-bold text-[19px] leading-tight text-(--pal-title) md:text-[22px]">
                    {project.name}
                  </h3>
                  {project.tagline && (
                    <span className="text-[14px] leading-snug text-(--pal-muted)">{project.tagline}</span>
                  )}
                </div>
              </div>
              {project.status && (
                <span className="shrink-0 rounded-[6px] border-2 border-(--pal-border) px-2 py-1 font-minecraft text-[12px] leading-none text-(--pal-heading)">
                  {project.status}
                </span>
              )}
            </div>

            {project.objective && (
              <div className="flex flex-col gap-2">
                <Label>Objective</Label>
                <Paragraphs body={project.objective} />
              </div>
            )}

            {(project.team || project.mine?.length > 0) && (
              <div className={`grid gap-5 ${project.team ? "md:grid-cols-2 md:gap-8" : ""}`}>
                {project.team && (
                  <div className="flex flex-col gap-2">
                    <Label>The team</Label>
                    <Paragraphs body={project.team} />
                  </div>
                )}
                {project.mine?.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <Label>What I did</Label>
                    <ul className="flex flex-col gap-2">
                      {project.mine.map((m) => (
                        <li key={m} className="flex gap-3 text-[15px] leading-[1.6] text-(--pal-text)">
                          <span aria-hidden className="mt-[0.55em] size-[6px] shrink-0 bg-(--pal-accent)" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {project.note && <p className="text-[14px] italic leading-snug text-(--pal-muted)">{project.note}</p>}

            {project.stack?.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <li key={t}>
                    <SkillBadge name={t} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Subprojects({ block }) {
  const subprojects = subprojectLists[block.list] ?? [];
  if (!subprojects.length) return null;
  return (
    <Section>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {subprojects.map((sub) => (
          <a
            key={sub.title}
            href={sub.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col overflow-hidden transition hover:border-(--pal-accent) ${INNER_CARD}`}
          >
            <div className="relative aspect-2/1 overflow-hidden">
              <Image
                src={sub.image}
                alt={sub.title}
                fill
                sizes="(min-width: 640px) 500px, 90vw"
                className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <div className="flex flex-col gap-1 p-3">
              <span className="font-minecraft font-bold text-[16px] text-[#e4ecd9]">{sub.title}</span>
              <span className="line-clamp-3 text-[14px] leading-snug text-(--pal-text)">{sub.description}</span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}

function Viewer({ block }) {
  return (
    <div className="flex flex-col gap-3">
      <ModelViewerBox src={block.src} />
      <span className="font-minecraft text-[13px] text-(--pal-muted) md:text-[14px]">Drag to rotate</span>
    </div>
  );
}

// The closing section: what I learned, what I'd do differently, what's next
function Reflection({ block }) {
  const { summary, learned, differently, next } = block;
  return (
    <div className="flex flex-col gap-6">
      {summary && <Paragraphs body={summary} />}
      {/* two columns only when there's something for each */}
      <div className={`grid gap-6 ${learned?.length > 0 && (differently || next) ? "md:grid-cols-2 md:gap-10" : ""}`}>
        {learned?.length > 0 && (
          <div className="flex flex-col gap-3">
            <Label>What I learned</Label>
            <ul className="flex flex-col gap-2">
              {learned.map((l) => (
                <li key={l} className="flex gap-3 text-[15px] leading-[1.6] text-(--pal-text) md:text-[16px]">
                  <span aria-hidden className="mt-[0.55em] size-[6px] shrink-0 bg-(--pal-accent)" />
                  <span>
                    <RichText text={l} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex flex-col gap-6">
          {differently && (
            <div className="flex flex-col gap-3">
              <Label>What I&apos;d do differently</Label>
              <Paragraphs body={differently} />
            </div>
          )}
          {next && (
            <div className="flex flex-col gap-3">
              <Label>What&apos;s next</Label>
              <Paragraphs body={next} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// the margin label of each block (none: the block runs full width)
function labelFor(block) {
  if (block.type === "callout") return block.title;
  if (block.type === "reflection") return block.heading ?? "Looking back";
  if (block.type === "viewer") return block.heading ?? "The 3D model";
  if (block.type === "subprojects") return block.heading ?? "What's inside";
  return block.heading;
}

const visible = (block) =>
  !(block.type === "media" && !hasShot(block.src)) &&
  !(block.type === "compare" && (!hasShot(block.left.src) || !hasShot(block.right.src))) &&
  !(block.type === "subprojects" && !subprojectLists[block.list]?.length);

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// The "story" layout (an item's `layout: "story"`; prototyped on Scout,
// after sydneyknguyen.com): a contents rail beside one reading column. Each
// section opens with a small label (with a pixel icon) and a `claim`: the
// point of the section in one sentence, set large in the body font. A block
// without a heading joins the section before it.
function Story({ blocks, head, className, style }) {
  const sections = [];
  for (const block of blocks) {
    const label = labelFor(block);
    if (label || !sections.length) {
      sections.push({ id: label ? `s-${slug(label)}` : "s-intro", label, icon: block.icon, claim: block.claim, blocks: [block] });
    } else {
      sections.at(-1).blocks.push(block);
    }
  }
  const rail = sections.filter((s) => s.label).map(({ id, label }) => ({ id, label }));
  const product = sections.find((s) => s.blocks.some((b) => b.type === "showcase"));

  let fig = 0;
  return (
    <article className={`${SEGMENT} ${className}`} style={style}>
      {head && <div className="pb-10 md:pb-12">{head}</div>}
      <div className={`grid grid-cols-1 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-x-14 ${head ? RULE : ""}`}>
        <div className="pt-10 pb-2 md:pt-14">
          <StoryRail items={rail} skip={product && { id: product.id, label: "Skip to the product" }} />
        </div>
        <div className="flex min-w-0 flex-col">
          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="flex scroll-mt-28 flex-col gap-5 py-10 last:pb-0 md:gap-6 md:py-14"
            >
              {s.label && (
                <div className="flex flex-col gap-3">
                  {(() => {
                    const Tag = s.claim ? "p" : "h2";
                    return (
                      <Tag className="flex items-center gap-2 font-minecraft text-[14px] leading-none text-(--pal-accent)">
                        <StoryIcon name={s.icon} />
                        {s.label}
                      </Tag>
                    );
                  })()}
                  {s.claim && (
                    <h2 className="max-w-[26ch] text-[26px] font-semibold leading-[1.15] tracking-[-0.01em] text-(--pal-title) md:text-[32px]">
                      {s.claim}
                    </h2>
                  )}
                </div>
              )}
              {s.blocks.map((block, i) => {
                if (block.type === "media" && block.caption) fig += 1;
                return <div key={`${block.type}-${i}`}>{renderBlock(block, fig)}</div>;
              })}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

// `head` (the meta strip) opens the article; `className` carries its
// entrance; `variant` "story" switches to the layout above
export default function Blocks({ blocks = [], head = null, className = "", style, variant }) {
  const shown = blocks.filter(visible);
  if (!shown.length && !head) return null;
  if (variant === "story") return <Story blocks={shown} head={head} className={className} style={style} />;

  let fig = 0;
  let n = 0;
  return (
    <article className={`${SEGMENT} ${className}`} style={style}>
      {head && <div className="pb-7 md:pb-9">{head}</div>}
      {shown.map((block, i) => {
        if (block.type === "media" && block.caption) fig += 1;
        const label = labelFor(block);
        const rule = i > 0 || head ? RULE : "";
        const content = renderBlock(block, fig);
        if (!label) {
          return (
            <div key={`${block.type}-${i}`} className={`${ROW} ${rule}`}>
              <div className="min-w-0 md:col-span-2">{content}</div>
            </div>
          );
        }
        n += 1;
        return (
          <section key={`${block.type}-${i}`} className={`${ROW} ${rule}`}>
            <header className="flex items-baseline gap-3 md:sticky md:top-28 md:flex-col md:gap-2.5 md:self-start">
              <span aria-hidden className="font-minecraft text-[13px] leading-none text-(--pal-accent)">
                {String(n).padStart(2, "0")}
              </span>
              <h2 className="font-minecraft font-bold text-[17px] leading-tight text-(--pal-heading) md:text-[18px]">
                {label}
              </h2>
            </header>
            <div className="min-w-0">{content}</div>
          </section>
        );
      })}
    </article>
  );
}

function renderBlock(block, fig) {
  switch (block.type) {
    case "text":
      return (
        <Section heading={block.heading}>
          <Paragraphs body={block.body} />
        </Section>
      );
    case "list":
      return <List block={block} />;
    case "facts":
      return <Facts block={block} />;
    case "media":
      return <Media block={block} fig={fig} />;
    case "compare":
      return <Compare block={block} />;
    case "featureGrid":
      return <FeatureGrid block={block} />;
    case "projects":
      return <Projects block={block} />;
    case "decisions":
      return <Decisions block={block} />;
    case "callout":
      return <Callout block={block} />;
    case "process":
      return <Process block={block} />;
    case "subprojects":
      return <Subprojects block={block} />;
    case "gallery":
      return <ModelGallery images={block.images} title={block.title} />;
    case "viewer":
      return <Viewer block={block} />;
    case "reflection":
      return <Reflection block={block} />;
    case "showcase":
      return <Showcase items={block.items} />;
    default:
      return null;
  }
}
