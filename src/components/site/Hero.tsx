import Image from "next/image";
import type { Profile } from "@/types";
import { Arrow } from "./ui";

/** Ink letters with a cream outline, so the name stays legible where it crosses the photo. */
const nameLine =
  "display block text-[14.5vw] leading-[0.9] tracking-[-0.02em] [paint-order:stroke_fill] [-webkit-text-stroke:0.08em_var(--color-cream)] md:text-[min(15.4vw,250px)]";

export function Hero({ profile, since }: { profile: Profile; since: string }) {
  const [first, ...rest] = profile.name.split(" ");
  const city = profile.location.split(",")[0];

  return (
    <section id="top" aria-labelledby="hero-title" className="gutter relative flex flex-col pb-16 pt-10 md:block md:pb-20 md:pt-[clamp(64px,10vh,120px)]">
      <div className="dashed note grid grid-cols-3 gap-4 border-b-2 pb-6 text-ink/70 md:w-[66%]">
        <span>{first.toLowerCase()} — ai/ml engineer</span>
        <span className="md:text-center">{city}, PK · PKT</span>
        <span className="text-right">shipping since {since}</span>
      </div>

      <figure data-reveal="right" className="reveal relative order-last mx-auto mt-12 w-full max-w-[420px] md:absolute md:right-[var(--gutter)] md:top-[calc(clamp(64px,10vh,120px)-24px)] md:mt-0 md:w-[31%] md:max-w-none">
        <div className="relative aspect-[2/3] overflow-clip rounded-[20px] border-2 border-ink bg-[radial-gradient(circle_at_50%_30%,#d8b796,#b4875f_70%)]">
          <Image
            src={profile.image}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            decoding="sync"
            sizes="(min-width: 768px) 30vw, 420px"
            className="object-cover object-[50%_0%]"
          />
        </div>
        <figcaption className="pill absolute inset-x-3 bottom-3 justify-center bg-cream px-4 py-2 text-[11px] font-normal tracking-[0.05em] normal-case">
          {"// "}{profile.headline.replaceAll("*", "").replace(/\.$/, "").toLowerCase()}
        </figcaption>
      </figure>

      <div className="relative mt-8 md:mt-12">
        <h1 id="hero-title" className="relative z-10">
          <span className={nameLine}>{first}</span>{" "}
          <span className={`${nameLine} text-right`}>{rest.join(" ")}</span>
          <span className="sr-only">, {profile.title}</span>
        </h1>

        <div
          aria-hidden
          className="absolute left-1/2 top-[0.4em] z-20 grid size-[0.95em] -translate-x-1/2 place-items-center rounded-full breathe border-[0.05em] text-[14.5vw] md:text-[min(15.4vw,250px)] md:top-[0.28em]"
        >
          <span className="display text-[0.22em]">AI</span>
        </div>
      </div>

      <div className="relative z-10 mt-10 flex flex-wrap gap-3 md:mt-14 md:w-[62%]">
        <a href="#contact" className="pill lift bg-lime px-7 py-4 text-[14px] md:px-9">
          Discuss a project
          <Arrow />
        </a>
        <a href="#impact" className="pill lift bg-cream px-7 py-4 text-[14px] md:px-9">
          Before/after
        </a>
      </div>
    </section>
  );
}
