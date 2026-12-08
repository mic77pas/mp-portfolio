"use client";

// Client-side media for case-study pages: the hero at the top of each page
// (sized to the medium: a laptop or phone for apps, the Figma frame for a web
// layout, the logo for a brand, the renders for a 3D model), plus the render
// gallery and the 3D viewer used as blocks further down.

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import LaptopMockup from "../LaptopMockup";

// three.js only downloads once a page with a model is opened
const ModelView = dynamic(
  () => import("../../src/components/ModelView").then((m) => m.ModelViewer),
  { ssr: false },
);

// Screen cut-out of the phone frame, as % of the frame image (from Figma)
const PHONE = {
  frame: "/comps/devices/iphone.png",
  screen: "left-[8.1%] top-[6.29%] w-[82.77%] h-[87.24%] rounded-[8%/4%]",
};

// shared entrance for the headline media
const MEDIA_IN = {
  initial: { opacity: 0, y: 30, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

function ScreenMedia({ video, image, title }) {
  return video ? (
    <video
      src={video}
      poster={image}
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 size-full object-cover object-top"
    />
  ) : (
    <Image src={image} alt={title} fill sizes="900px" className="object-cover object-top" />
  );
}

function DeviceFrame({ device = "laptop", ...media }) {
  if (device === "phone") {
    return (
      <motion.div
        className="relative mx-auto aspect-[400/796] w-[min(260px,70vw)]"
        {...MEDIA_IN}
      >
        <div className={`absolute overflow-hidden bg-black ${PHONE.screen}`}>
          <ScreenMedia {...media} />
        </div>
        <Image src={PHONE.frame} alt="" fill sizes="296px" className="pointer-events-none select-none" />
      </motion.div>
    );
  }

  // the full width of its column (the left half of the page's top section)
  return (
    <LaptopMockup className="w-full">
      <ScreenMedia {...media} />
    </LaptopMockup>
  );
}

// A web layout framed like a selected frame on a Figma canvas: its name above,
// an outline with corner handles, its size below
function LayoutShowcase({ item }) {
  const layout = item.layout ?? { image: item.image, label: item.title };
  return (
    <motion.div {...MEDIA_IN} className="flex w-full flex-col gap-2.5 font-minecraft text-[13px] md:text-[15px]">
      <span className="truncate text-(--pal-accent)">
        <span className="opacity-60">#</span> {layout.label}
      </span>
      <div className="relative outline-2 outline-(--pal-accent)">
        <Image
          src={layout.image}
          alt={`${item.title}: ${layout.label}`}
          width={layout.width ?? 1600}
          height={layout.height ?? 900}
          sizes="(min-width: 1070px) 1040px, 95vw"
          className="block h-auto w-full"
        />
        {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-left-1.5 -bottom-1.5", "-right-1.5 -bottom-1.5"].map(
          (pos) => (
            <span
              key={pos}
              aria-hidden
              className={`absolute ${pos} size-3 border-2 border-(--pal-accent) bg-(--pal-header)`}
            />
          ),
        )}
      </div>
      {layout.width && (
        <div className="flex justify-center">
          <span className="rounded-[3px] bg-(--pal-accent) px-2 py-0.5 text-[12px] leading-tight text-(--pal-deep) tabular-nums md:text-[13px]">
            {layout.width} × {layout.height}
          </span>
        </div>
      )}
    </motion.div>
  );
}

// A logo: its evolution clip (one key version per design phase, landing on
// the final mark) when there is one, otherwise the final mark on its own
function LogoShowcase({ item, clip }) {
  return (
    <motion.div
      {...MEDIA_IN}
      className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[16px] border-2 border-(--pal-border) bg-[#1f1f1f] shadow-[0px_6px_0px_rgba(0,0,0,0.45)]"
    >
      {clip ? (
        <video
          src={clip}
          poster={item.popupImage ?? item.image}
          autoPlay
          muted
          loop
          playsInline
          aria-label={`${item.title}: from first sketches to the final mark`}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <Image
          src={item.popupImage ?? item.image}
          alt={item.title}
          fill
          sizes="560px"
          className="object-contain"
        />
      )}
    </motion.div>
  );
}

const GALLERY_GAP = 12;

// One large render with every render as a card in a column beside it. All
// are 16:9, so nothing jumps when the render changes; the cards share the
// main render's height.
export function ModelGallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const n = images.length;
  const cardWidth = `calc((100cqw - ${GALLERY_GAP}px - ${((n - 1) * GALLERY_GAP * 16) / 9}px) / ${n + 1})`;

  return (
    <section className="@container">
      <div className="flex flex-col gap-3 sm:flex-row" style={{ "--card-w": cardWidth }}>
        <div className="relative aspect-video min-w-0 flex-1 overflow-hidden rounded-[9px] bg-[#161616]">
          <AnimatePresence initial={false}>
            <motion.div
              key={images[index]}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Image
                src={images[index]}
                alt={`${title} render ${index + 1}`}
                fill
                sizes="(min-width: 1070px) 820px, 95vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {n > 1 && (
          <ul className="grid grid-cols-4 gap-3 sm:flex sm:w-(--card-w) sm:shrink-0 sm:flex-col">
            {images.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show render ${i + 1}`}
                  aria-pressed={i === index}
                  className={`relative block aspect-video w-full cursor-pointer overflow-hidden rounded-[9px] border-2 transition ${
                    i === index ? "border-(--pal-accent)" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="300px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

// The interactive 3D model
export function ModelViewerBox({ src }) {
  return (
    <div className="w-full overflow-hidden rounded-[14px] bg-black">
      <ModelView src={src} aspectClass="aspect-[1080/611]" />
    </div>
  );
}

// The headline media for a project page, chosen by kind. It sits in the left
// half of the page's top section, beside the header. `clip` is the project's
// preview clip (public/projects/previews/<slug>.mp4) when there is one: it
// plays in the laptop (or the logo frame), falling back to the longer `gif`
// recording, then the still image.
export default function ProjectHero({ item, clip }) {
  if (item.kind === "model") {
    return item.images?.length ? <ModelGallery images={item.images} title={item.title} /> : null;
  }
  if (item.kind === "design") {
    return item.category === "Logo" ? <LogoShowcase item={item} clip={clip} /> : <LayoutShowcase item={item} />;
  }
  return <DeviceFrame device={item.device} video={clip ?? item.gif} image={item.image} title={item.title} />;
}
