import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { WorkCard } from "../../../../_components/home/WorkCards";
import { RoleDetails, rise } from "../../../../_components/casestudy/CaseHeader";
import Blocks from "../../../../_components/casestudy/Blocks";
import NextLink from "../../../../_components/casestudy/NextLink";
import { workExperience, findWork } from "../../../../data/work";

// One page per role, opened from the home page's work cards. It opens with
// that same card (static), then the case-study article: the details the card
// doesn't show, the body blocks (the projects done there, what was mine, the
// hard parts) and a reflection.

export function generateStaticParams() {
  return workExperience.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const role = findWork(slug);
  return role ? { title: `${role.title} at ${role.company}`, description: role.summary } : {};
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const role = findWork(slug);
  if (!role) notFound();

  const { company, type, href, intro, stack, facts, blocks } = role;
  const i = workExperience.indexOf(role);
  const next = workExperience[(i + 1) % workExperience.length];

  return (
    // full width with the home page's side padding; top padding clears the
    // fixed header (70px phones, 82px wider)
    <article className="w-full px-5 md:px-6 flex flex-col gap-8 pt-[96px] pb-16 md:gap-10 md:pt-[114px] md:pb-[100px]">
      <div className="flex flex-col gap-6">
        <Link
          href="/#experience"
          className="flex w-fit items-center gap-2 font-minecraft text-[14px] text-(--ui-accent) transition-colors hover:text-(--ui-strong)"
        >
          <ArrowLeft size={16} aria-hidden />
          All experience
        </Link>

        {/* the same card as on the home page, without its link */}
        <WorkCard role={role} page {...rise(0.1)} />
      </div>

      {/* then one article: the details the card doesn't show at its head,
          then the body blocks as numbered rows */}
      <div className="flex flex-col gap-5 md:gap-6">
        <Blocks
          {...rise(0.4)}
          head={
            <RoleDetails
              intro={intro}
              type={type}
              tools={stack ?? []}
              links={[{ href, label: `Visit ${company}`, icon: "site" }]}
              facts={facts}
            />
          }
          blocks={blocks}
        />

        <NextLink
        next={
          next && next !== role
            ? { href: `/work/${next.slug}`, title: `${next.title}, ${next.company}`, label: "Next role" }
            : null
        }
          back={{ href: "/#experience", label: "All experience" }}
        />
      </div>
    </article>
  );
}
