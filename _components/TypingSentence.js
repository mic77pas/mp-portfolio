"use client";
import { motion } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import { Montserrat } from "next/font/google";
import { SearchIcon } from "raster-react";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export default function TypingSentence() {
  return (
    <motion.div
      // the reveal's clip reaches a few px past the bar, so the light-mode
      // outline and drop around it aren't cut off
      initial={{ opacity: 0, clipPath: "inset(-6px 100% -10px -6px)" }}
      animate={{ opacity: 1, clipPath: "inset(-6px -6px -10px -6px)" }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.3 }} // <- grow from left
      className={`
        ${montserrat.className}
        relative flex flex-row items-center text-[#A1BD98] day:text-[#3b5634]
       w-full max-w-[540px] h-[52px]
        md:w-[540px] md:h-[54px]
        px-3 py-2 gap-1 md:gap-3 z-20
        hover:brightness-120 transition-all duration-200
      `}
    >
      {/* the pixel bar: dark olive at night; by day a flat sage-paper card
          (sentence-light-flat.png: the bar's shape without its baked-in
          shadow step) with the name's deep-green 2px outline + 5px drop,
          traced round the bar's pixel shape by stacked drop-shadows */}
      <div className="absolute inset-0 -z-10 bg-[url('/comps/sentence.png')] day:bg-[url('/comps/sentence-light-flat.png')] bg-[length:100%_100%] day:[filter:drop-shadow(2px_0_0_#1f3a1b)_drop-shadow(-2px_0_0_#1f3a1b)_drop-shadow(0_2px_0_#1f3a1b)_drop-shadow(0_-2px_0_#1f3a1b)_drop-shadow(0_3px_0_#1f3a1b)]" />

      {/* the icon draws in currentColor, so it follows the text colour */}
      <SearchIcon className="mb-1" size={40} strokeWidth={1} radius={4} />

      <div className="overflow-hidden mb-1">
        <TypeAnimation
          sequence={[
            "developer and designer",
            2000,
            "engineering student",
            2000,
            "eager learner",
            2000,
            "boardgame fanatic",
            2000,
            "climbing enjoyer",
            500,
            "climbing enthusiast",
            2000,
          ]}
          wrapper="span"
          speed={50}
          deletionSpeed={50}
          repeat={Infinity}
          className="text-[22px] md:text-[26px] leading-tight font-minecraft font-normal"
        />
      </div>
    </motion.div>
  );
}
