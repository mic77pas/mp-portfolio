import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

// The end of a case study: a card for the next one, and the way back.
// `next` is { href, title, label, image } (label like "Next project").
export default function NextLink({ next, back }) {
  return (
    <nav aria-label="More" className="flex flex-col gap-4 border-t-2 border-(--pal-border)/60 pt-8">
      {next && (
        <Link
          href={next.href}
          className="group flex items-center gap-4 rounded-[12px] border-2 border-(--pal-border) bg-(--pal-surface)/85 p-3 shadow-[0px_4px_0px_rgba(0,0,0,0.4)] day:border-[#1f3a1b] day:shadow-[0px_4px_0px_#1f3a1b] transition-colors hover:border-(--pal-heading) md:gap-6 md:p-4"
        >
          {next.image && (
            <span className="relative aspect-[16/10] w-[110px] shrink-0 overflow-hidden rounded-[8px] bg-(--pal-deep) md:w-[180px]">
              <Image src={next.image} alt="" fill sizes="180px" className="object-cover" />
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="font-minecraft text-[12px] leading-none tracking-[1.5px] uppercase text-(--pal-muted)">
              {next.label}
            </span>
            <span className="font-minecraft font-bold text-[18px] leading-tight text-(--pal-title) md:text-[22px]">
              {next.title}
            </span>
          </span>
          <ArrowRight
            size={22}
            aria-hidden
            className="shrink-0 text-(--pal-heading) transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      )}
      {back && (
        <Link
          href={back.href}
          className="flex w-fit items-center gap-2 font-minecraft text-[14px] text-(--pal-heading) transition-colors hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden />
          {back.label}
        </Link>
      )}
    </nav>
  );
}
