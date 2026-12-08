import Image from "next/image";

// Device mockups for the work cards and the work pages, laid out from the
// Figma file (V4 page): the frames and the pre-skewed screenshots are
// separate layers, positioned in percentages of the device's box so the
// whole thing scales with its width.
//
// Hover motion is driven by the nearest `group` ancestor (the card).

const ease = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

// A laptop seen from the front-left, with its shadow underneath. Box is the
// Figma device frame: 457.7 x 206.7.
export function Laptop({ screen, alt = "", className = "", sizes = "460px" }) {
  return (
    <div
      className={`relative aspect-[457.7/206.7] ${className}`}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
    >
      <Image
        src="/work/devices/laptop-shadow.webp"
        alt=""
        width={1000}
        height={68}
        className="absolute left-0 top-[84.86%] h-[15.14%] w-full mix-blend-multiply"
      />
      <div className={`absolute inset-0 ${ease} group-hover:-translate-y-[3%] group-hover:scale-[1.03]`}>
        <Image
          src="/work/devices/laptop.webp"
          alt=""
          width={1000}
          height={515}
          sizes={sizes}
          className="absolute left-[7.32%] top-0 h-[99.27%] w-[87.12%]"
        />
        <Image
          src="/work/devices/laptop-logo.webp"
          alt=""
          width={48}
          height={19}
          className="absolute left-[59.76%] top-[83.57%] h-[2.67%] w-[3.11%]"
        />
        <Image
          src={screen}
          alt=""
          width={900}
          height={595}
          sizes={sizes}
          className="absolute left-[39.19%] top-[2.07%] h-[78.92%] w-[53.95%] transition-[filter] duration-500 group-hover:brightness-110"
        />
      </div>
    </div>
  );
}

// One phone: the frame shows a sliver of the side on the left or right, so the
// screen sits off-centre the other way.
function Phone({ side, screen, className = "" }) {
  const left = side === "left";
  return (
    <div className={`relative aspect-[0.4206] ${className}`}>
      <Image
        src={left ? "/work/devices/phone-left.webp" : "/work/devices/phone-right.webp"}
        alt=""
        width={320}
        height={760}
        className="absolute inset-0 size-full"
      />
      <Image
        src={screen}
        alt=""
        width={300}
        height={785}
        className={`absolute top-[1.2%] h-[97.6%] w-[88.68%] ${left ? "left-[9.78%]" : "left-[1.43%]"}`}
      />
    </div>
  );
}

// Two phones, the left one tilted back and higher, the right one tilted
// forward and lower; they fan apart on hover. Box: 260 x 300.
export function Phones({ screens, alt = "", className = "" }) {
  const [leftScreen, rightScreen] = screens;
  return (
    <div
      className={`relative aspect-[260/300] ${className}`}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
    >
      <div className={`absolute left-0 top-0 w-[40.3%] -rotate-[3.88deg] ${ease} group-hover:-translate-x-[6%] group-hover:-translate-y-[3%] group-hover:-rotate-[8deg]`}>
        <Phone side="left" screen={leftScreen} />
      </div>
      <div className={`absolute left-[58%] top-[23%] w-[38.4%] rotate-[3.59deg] ${ease} group-hover:translate-x-[6%] group-hover:-translate-y-[6%] group-hover:rotate-[8deg]`}>
        <Phone side="right" screen={rightScreen} />
      </div>
    </div>
  );
}

export default function DeviceMockup({ mockup, alt, className = "", sizes }) {
  if (mockup.type === "phones") {
    return <Phones screens={mockup.screens} alt={alt} className={className} />;
  }
  return <Laptop screen={mockup.screen} alt={alt} className={className} sizes={sizes} />;
}
