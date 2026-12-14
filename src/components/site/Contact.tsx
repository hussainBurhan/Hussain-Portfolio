import { ArrowUpRight } from "lucide-react";
import type { Profile } from "@/types";

export function Contact({ profile }: { profile: Profile }) {
  const size = "display block text-[clamp(64px,calc(var(--u)*14.6),234px)]";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-gap scroll-mt-10">
      <div className="grid md:grid-cols-[1fr_auto]">
        <h2 id="contact-title" className="contents">
          <span className={`${size} md:col-span-2`}>Have a project?</span>{" "}
          <span
            className={`${size} mt-5 text-right md:col-start-2 md:row-start-2 md:mt-[calc(var(--u)*4.4)] md:mr-[calc(var(--u)*4.2)]`}
          >
            Let’s talk
          </span>
        </h2>

        <div className="mt-10 flex flex-row-reverse items-center justify-end gap-6 md:row-start-2 md:mt-[calc(var(--u)*7)] md:flex-row md:items-start md:justify-start md:gap-[calc(var(--u)*4)] md:pl-[8%]">
          <a
            href={`mailto:${profile.email}`}
            className="grid size-32 shrink-0 place-content-center justify-items-center gap-3 rounded-full bg-sun transition-colors hover:bg-ink hover:text-white md:mt-[calc(var(--u)*2.6)] md:size-[clamp(112px,calc(var(--u)*11.1),176px)]"
          >
            <span className="display text-[clamp(26px,calc(var(--u)*2.5),40px)]">Hire me</span>
            <ArrowUpRight aria-hidden className="size-6" />
          </a>
          <p className="copy max-w-[19em] text-body">
            {profile.availability}. If you need a RAG pipeline, an agent workflow or the backend that
            carries it, send me an email.
          </p>
        </div>
      </div>
    </section>
  );
}
