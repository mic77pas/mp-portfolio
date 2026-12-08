import LogoLoop from "../src/components/LogoLoop";
import { skills, CATEGORY_COLORS } from "../data/skills";
import { useMemo, useState, useCallback } from "react";
import { motion } from "motion/react";

const hexToRgba = (hex, alpha = 0.3) => {
  if (!hex) return "transparent";
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// LogoLoop sets its icon size and gap as inline CSS variables from number
// props; pointing them at these instead lets them change with the breakpoint
// (it re-measures on resize)
const LOOP_SIZES = {
  "--logoloop-logoHeight": "var(--skills-icon)",
  "--logoloop-gap": "var(--skills-gap)",
};

export default function Skills() {
  const [counter, setCounter] = useState(0);

  const handleClick = useCallback(() => {
    setCounter((prev) => prev + 1);
  }, []);

  const skillsByCategory = useMemo(() => {
    return skills.reduce((acc, skill) => {
      const category = skill.category || "Other"; // Fallback
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(skill);
      return acc;
    }, {});
  }, []);

  const sortedSkills = useMemo(() => {
    // 1. Combine all skills into a single array
    const allSkills = Object.values(skillsByCategory).flat();

    // 2. Sort the skills based on their category (for visual grouping by color)
    const categoryOrder = Object.keys(CATEGORY_COLORS);

    allSkills.sort((a, b) => {
      const indexA = categoryOrder.indexOf(a.category);
      const indexB = categoryOrder.indexOf(b.category);
      return indexA - indexB;
    });

    return allSkills;
  }, [skillsByCategory]);

  // Each icon is a mask over the page palette's accent colour (rather than
  // an <img>), so the loop follows the palette like the rest of the page
  const logoProps = useMemo(
    () =>
      skills.map((skill) => ({
        node: (
          <span
            style={{ maskImage: `url("${skill.icon}")` }}
            className="block size-(--logoloop-logoHeight) bg-(--pal-accent) mask-contain mask-no-repeat mask-center"
          />
        ),
        title: skill.name,
        ariaLabel: skill.name,
        href: skill.link,
      })),
    [],
  );

  return (
    <motion.div
      //   initial={{ opacity: 0, y: 50 }} // starts slightly below, invisible
      //   whileInView={{ opacity: 1, y: 0 }} // fades & slides up
      //   transition={{ duration: 0.7, ease: "easeOut" }} // smooth timing
      //   viewport={{ once: true, amount: 0.2 }} // triggers only once when 20% is visible
      className="flex flex-col pb-12 md:pb-4 justify-center items-center"
    >
      {/* <h2 className="font-minecraft text-4xl font-bold text-[#90AD8F] text-shadow-[0px_3px_1px_rgba(0,0,0,0.5)] mb-6">
        Tech Stack
      </h2> */}
      {/* <hr className="h-1 w-full bg-gradient-to-r from-[#98B493] via-[#7da376] to-[#98B493] border-0 rounded" /> */}
      <div className="w-full">
        <LogoLoop
          logos={logoProps}
          speed={60}
          direction="left"
          style={LOOP_SIZES}
          pauseOnHover={true}
          fadeOut={true}
          fadeOutColor="var(--pal-surface)"
          scaleOnHover={true}
          className="[--skills-icon:34px] [--skills-gap:20px] md:[--skills-icon:48px] md:[--skills-gap:30px] border-2 border-(--pal-border) bg-(--pal-surface) shadow-lg pb-2 pt-3 rounded-xl"
          // style={{ boxShadow: "0px 4px 4px rgba(0,0,0,0.5)" }}
        />
      </div>
      {/* <div
        className="flex flex-col w-full mb-6 p-3 rounded-b-2xl border border-[#384438] bg-[#131813]/75 day:border-(--pal-border) day:bg-(--pal-surface)/85 py-5"
        style={{ boxShadow: "0px 4px 8px rgba(0,0,0,0.5)" }}
      >
        <div className="flex flex-row flex-wrap justify-center gap-3">
          {sortedSkills.map((skill) => (
            <a
              key={skill.name}
              href={skill.link}
              target="_blank"
              className="skill-blob border transition-colors"
              style={{
                borderColor: CATEGORY_COLORS[skill.category] ?? "#dfdfdf",
                backgroundColor: hexToRgba(
                  CATEGORY_COLORS[skill.category],
                  0.15,
                ),
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = hexToRgba(
                  CATEGORY_COLORS[skill.category],
                  1,
                ); // stronger on hover
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = hexToRgba(
                  CATEGORY_COLORS[skill.category],
                  0.15,
                );
              }}
            >
              {skill.name}
            </a>
          ))}
        </div>
      </div> */}
    </motion.div>
  );
}
