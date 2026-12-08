"use client";

import { Children, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// The experience cards as a deck (after calebwu.ca, but scroll-linked rather
// than snapping): each card sticks under the header a little lower than the
// one before, so the next slides up over it and a strip of every earlier
// card's brand colour stays in view. Covered cards settle back (a touch
// smaller and darker). When the deck's container ends, the whole stack
// scrolls away together. Under reduced motion it's a plain list.

// How much of each earlier card stays showing above the next (--deck-peek,
// set on the deck): on wide screens enough for its logo and title line, so
// the finished stack still shows every role behind the front card.

function DeckItem({ index, count, progress, children }) {
  const reduce = useReducedMotion();
  const covered = !reduce && index < count - 1;
  // this card's share of the scroll, from reaching its place to the end
  const start = index / count;
  const next = (index + 1) / count;

  // each card further back is a step narrower, like a fanned deck, and only
  // lightly shaded so it still reads behind the front card
  const scale = useTransform(progress, [start, 1], [1, covered ? 1 - (count - 1 - index) * 0.04 : 1]);
  const shade = useTransform(progress, [start, next], [0, covered ? 0.15 : 0]);

  return (
    <div
      className="sticky motion-reduce:static"
      style={{ top: `calc(var(--deck-top) + ${index} * var(--deck-peek))` }}
    >
      <motion.div style={{ scale, transformOrigin: "50% 0%" }} className="relative">
        {children}
        <motion.div
          aria-hidden
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 rounded-[20px] bg-black"
        />
      </motion.div>
    </div>
  );
}

export default function WorkDeck({ children }) {
  const ref = useRef(null);
  const cards = Children.toArray(children);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 104px", "end end"] });

  return (
    <div
      ref={ref}
      // the space between cards is the scroll each one gets on its own;
      // the bottom padding holds the finished stack before it moves on
      className="flex flex-col gap-[30px] pb-[16vh] [--deck-peek:40px] [--deck-top:84px] md:gap-[48px] md:pb-[28vh] md:[--deck-peek:64px] md:[--deck-top:104px] motion-reduce:gap-[30px] motion-reduce:pb-0"
    >
      {cards.map((card, i) => (
        <DeckItem key={card.key ?? i} index={i} count={cards.length} progress={scrollYProgress}>
          {card}
        </DeckItem>
      ))}
    </div>
  );
}
