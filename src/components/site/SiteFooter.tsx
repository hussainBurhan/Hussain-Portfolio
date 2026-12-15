import type { Profile } from "@/types";
import { LocalTime } from "./LocalTime";
import { Arrow } from "./ui";

const link = "underline-offset-4 hover:text-lime hover:underline";

export function SiteFooter({ profile }: { profile: Profile }) {
  const handle = profile.github.split("/").filter(Boolean).at(-1);

  return (
    <footer id="contact" className="gutter bg-ink pb-24 pt-24 text-cream md:pt-28">
      <p className="note">{"// "}got a model to ship? a pipeline? a question?</p>
      <a
        href={`mailto:${profile.email}`}
        className="display reveal group mt-6 inline-flex items-center gap-[0.2em] hover:opacity-75 text-[clamp(72px,11vw,160px)] leading-[0.95] tracking-[-0.02em] text-lime"
      >
        Write me
        <Arrow className="w-[0.7em] transition-[translate] duration-200 group-hover:translate-x-[0.12em]" />
      </a>
      {profile.availability && <p className="mt-6 max-w-[40em] leading-[1.7]">{profile.availability}. RAG pipelines, agent workflows and the backends that carry them.</p>}

      <div className="note mt-20 grid gap-4 border-t-2 border-dashed border-olive pt-6 sm:grid-cols-2 lg:flex lg:justify-between">
        <a href={`mailto:${profile.email}`} className={`${link} normal-case tracking-[0.04em]`}>
          {profile.email}
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
          GitHub: @{handle}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn
        </a>
        <p>
          {profile.location} · <LocalTime timezone={profile.timezone} />
        </p>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
