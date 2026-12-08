// Long-form text: anything read as sentences (case-study paragraphs, bios,
// summaries). Body font, a comfortable size and line height, and a line
// length that stays readable on wide screens. The pixel font is for headings
// and labels only (see docs/portfolio-design-direction.md).
//
// `lead` is the larger intro paragraph under a page title.
export default function Prose({
  as: Tag = "div",
  lead = false,
  className = "",
  children,
}) {
  const size = lead
    ? "text-[17px] md:text-[19px] leading-[1.6]"
    : "text-[15px] md:text-[17px] leading-[1.7]";
  return (
    <Tag
      className={`font-body font-normal ${size} max-w-[68ch] text-(--pal-text) [&_p+p]:mt-4 ${className}`}
    >
      {children}
    </Tag>
  );
}
