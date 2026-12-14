import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/types";
import { SiteNav } from "./SiteNav";

// Scales with the width, and gives way on short screens so the two headline
// blocks never run into the text above and below them.
const headline =
  "display whitespace-nowrap text-[clamp(84px,25vw,190px)] md:text-[min(calc(var(--u)*11.4),max(calc(27svh-80px),calc(var(--u)*7.5)))]";
const smallTitle = "display tracking-normal text-[clamp(26px,calc(var(--u)*2.5),40px)]";

export function Hero({ profile }: { profile: Profile }) {
  const social = [
    { href: profile.github, label: "GitHub", Icon: Github },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
  ];
  const firstName = profile.name.split(" ")[0];
  const lead = profile.intro.split(". ")[0] + ".";

  return (
    <section
      id="home"
      className="relative flex flex-col bg-blue text-white md:block md:h-[min(calc(var(--u)*69),calc(100svh-var(--frame)*2))] md:min-h-[calc(var(--u)*48)]"
    >
      <div className="p-5 pb-0 md:px-[calc(var(--u)*2.8)] md:pt-[calc(var(--u)*2.1)]">
        <SiteNav name={profile.name} email={profile.email} />
      </div>

      <h1 className="contents">
        <span
          className={`${headline} relative z-10 mt-8 block px-5 md:absolute md:left-[calc(var(--u)*2.8)] md:top-[min(calc(var(--u)*14.3),20svh)] md:mt-0 md:px-0`}
        >
          AI/ML
          <br />
          Engineer
        </span>{" "}
        <span
          className={`${headline} relative z-10 block px-5 max-md:order-1 max-md:-mt-[17vw] md:absolute md:bottom-[calc(var(--u)*5)] md:left-[71.5%] md:px-0`}
        >
          Builds
          <br />
          AI that
          <br />
          ships
        </span>
      </h1>

      <div className="relative mx-auto mt-[1vw] aspect-square w-[min(88vw,440px)] max-md:[mask-image:linear-gradient(#000_68%,transparent_96%)] md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:h-[min(83%,calc(var(--u)*48))] md:w-auto md:-translate-x-1/2">
        <Image
          src={profile.image}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          decoding="sync"
          sizes="(min-width: 768px) min(48vw, 768px), 88vw"
          className="object-contain object-bottom"
        />
      </div>

      <div className="px-5 pb-8 pt-8 max-md:order-2 md:absolute md:bottom-[calc(var(--u)*5)] md:left-[calc(var(--u)*2.8)] md:w-[23%] md:p-0">
        <p className={smallTitle}>Hi, I am {firstName}</p>
        <p className="copy mt-5">{lead}</p>
      </div>

      <div className="px-5 pb-8 max-md:order-3 md:absolute md:left-[71.5%] md:right-[calc(var(--u)*2.8)] md:top-[min(calc(var(--u)*14.3),20svh)] md:p-0">
        <p className="display tracking-[0.01em] text-[clamp(22px,calc(var(--u)*1.8),28px)]">Follow me</p>
        <ul className="mt-4 flex gap-2.5">
          {social.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="grid size-11 place-items-center rounded-full border border-white/80 transition-colors hover:border-sun hover:bg-sun hover:text-ink lg:size-12"
              >
                <Icon aria-hidden className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>
        <p className="copy mt-4">
          {profile.title} at {profile.company}
          {profile.availability && <>. {profile.availability}</>}
        </p>
      </div>
    </section>
  );
}
