import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";
import ScrambleText from "../../src/components/ScrambleText";
import DeviceMockup from "./DeviceMockup";
import WorkDeck from "./WorkDeck";
import { workExperience } from "../../data/work";

// Where each kind of mockup sits: beside the text from lg up (as in the Figma
// card), centred under it below that. The phones hang off the card's bottom
// edge either way.
const stage = {
  laptop:
    "relative mx-auto mt-6 w-full max-w-[420px] lg:absolute lg:right-[22px] lg:top-[42px] lg:mt-0 lg:w-[458px] lg:max-w-none",
  phones:
    "relative mx-auto mt-4 -mb-[110px] w-[230px] lg:absolute lg:right-[34px] lg:top-[15px] lg:m-0 lg:w-[260px]",
};

// The role's card. On the home page it links to the role's page; at the top
// of that page (`page`) it's the same card, static, with the title as the
// page heading and no "See the role".
export function WorkCard({ role, page = false, className = "", style }) {
  const { slug, title, company, date, logo, summary, color, mockup } = role;
  const Card = page ? "div" : Link;
  const Title = page ? "h1" : "h3";

  return (
    <Card
      {...(page ? {} : { href: `/work/${slug}` })}
      style={{ backgroundColor: color, ...style }}
      // the card itself stays put on hover; only its devices move
      className={`group relative flex flex-col overflow-hidden rounded-[20px] p-6 md:p-[30px] lg:min-h-[289px] text-white shadow-[0px_12px_28px_-8px_rgba(0,0,0,0.4)] ${className}`}
    >
      <div className="relative z-10 flex flex-1 flex-col gap-5 lg:max-w-[540px]">
        <div className="flex items-center gap-4 md:gap-[18px]">
          <span className="relative size-[60px] md:size-[80px] shrink-0 overflow-hidden rounded-full bg-white">
            <Image src={logo} alt="" fill sizes="80px" className="object-cover" />
          </span>
          <span className="flex min-w-0 flex-col gap-1 font-minecraft text-[17px] md:text-[20px] leading-tight [text-shadow:0px_2px_1px_rgba(0,0,0,0.39)]">
            <Title className="font-bold">{title}</Title>
            <span>{company}</span>
          </span>
        </div>

        <p className="font-body text-[14px] md:text-[15px] leading-[1.6]">
          {summary}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 font-minecraft text-[14px] md:text-[15px]">
          <span>{date}</span>
          {!page && (
            <span className="flex items-center gap-1 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
              See the role
              <ArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
          )}
        </div>
      </div>

      <DeviceMockup
        mockup={mockup}
        alt={page ? `${company} on screen` : undefined}
        className={stage[mockup.type]}
        sizes="(min-width: 1024px) 460px, 420px"
      />
    </Card>
  );
}

export default function WorkCards() {
  return (
    <section id="experience" className="flex w-full flex-col gap-5 scroll-mt-28">
      <ScrambleText
        as="h2"
        text="Experience"
        className="font-minecraft font-bold text-[20px] text-[#c1dab6]"
      />

      {/* the cards stack as you scroll (WorkDeck) */}
      <WorkDeck>
        {workExperience.map((role, i) => (
          <Reveal key={role.slug} delay={0.06 * i} y={20}>
            <WorkCard role={role} />
          </Reveal>
        ))}
      </WorkDeck>
    </section>
  );
}
