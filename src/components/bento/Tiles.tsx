import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import type {
  Certification,
  Education,
  Job,
  Profile,
  Program,
  Stat,
} from "@/types";
import { Label, Tile } from "./Tile";
import { LocalTime } from "./LocalTime";

/** Renders `*word*` in the headline as a blue highlight. */
function Headline({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <span key={i} className="text-blue">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function IntroTile({ profile, className = "" }: { profile: Profile; className?: string }) {
  return (
    <Tile className={`justify-between gap-8 ${className}`}>
      <Label>
        {profile.name} · {profile.title}
      </Label>
      <h1 className="text-[clamp(40px,4.6vw,64px)] font-extrabold leading-[0.98] tracking-[-0.035em]">
        <Headline text={profile.headline} />
      </h1>
      <p className="max-w-[480px] text-base leading-relaxed text-body">{profile.intro}</p>
    </Tile>
  );
}

export function PhotoTile({ profile, className = "" }: { profile: Profile; className?: string }) {
  return (
    <Tile className={`min-h-[420px] p-0 ${className}`}>
      <Image
        src={profile.image}
        alt={`Portrait of ${profile.name}`}
        fill
        priority
        sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-[center_20%]"
      />
      {profile.availability && (
        <p className="absolute bottom-3.5 left-3.5 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold">
          <span className="size-2 rounded-full bg-live" aria-hidden />
          {profile.availability}
        </p>
      )}
    </Tile>
  );
}

export function StatTile({ stat, className = "" }: { stat: Stat; className?: string }) {
  const tone = stat.tone === "plain" ? "white" : stat.tone;
  const labelColor =
    stat.tone === "blue" ? "text-[#c9d4ff]" : stat.tone === "orange" ? "text-[#ffe0d6]" : "text-muted";
  return (
    <Tile tone={tone} className={`justify-between ${className}`}>
      <Label className={labelColor}>{stat.label}</Label>
      <p className="text-5xl font-extrabold leading-none sm:text-6xl tracking-[-0.04em]">{stat.value}</p>
    </Tile>
  );
}

export function LocationTile({ profile, className = "" }: { profile: Profile; className?: string }) {
  const [city, country] = profile.location.split(", ");
  return (
    <Tile tone="ink" className={`justify-between ${className}`}>
      <Label className="text-[#9a9a94]">Based in</Label>
      <div>
        <p className="text-[22px] font-semibold leading-[1.1] sm:text-[26px]">
          {city},
          <br />
          {country}
        </p>
        <p className="mt-1 text-sm text-[#9a9a94]">
          <LocalTime timezone={profile.timezone} /> local time · GMT+5
        </p>
      </div>
    </Tile>
  );
}

export function ExperienceTile({ jobs, className = "" }: { jobs: Job[]; className?: string }) {
  return (
    <Tile className={className} id="experience">
      <Label>Experience</Label>
      <ol className="mt-4">
        {jobs.map((job) => (
          <li key={job.company} className="border-t border-line py-4">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-lg font-semibold leading-tight">{job.company}</p>
              <p className="shrink-0 text-[13px] text-muted">
                {job.start} – {job.end}
              </p>
            </div>
            <p className="text-[13px] text-muted">{job.role}</p>
            {job.progression && (
              <p className="mt-2 flex flex-wrap items-center gap-1 text-xs font-semibold">
                {job.progression.map((step, i) => (
                  <span key={step} className="flex items-center gap-1">
                    {i > 0 && <span className="text-muted">→</span>}
                    <span
                      className={`rounded-full px-2 py-0.5 ${
                        i === job.progression!.length - 1 ? "bg-lime" : "bg-canvas"
                      }`}
                    >
                      {step}
                    </span>
                  </span>
                ))}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-body">{job.summary}</p>
          </li>
        ))}
      </ol>
    </Tile>
  );
}

export function StackTile({
  skills,
  className = "",
}: {
  skills: Record<string, string[]>;
  className?: string;
}) {
  return (
    <Tile className={className} id="stack">
      <Label>Stack</Label>
      <div className="mt-4 space-y-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <p className="mb-1.5 text-xs text-muted">{group}</p>
            <ul className="flex flex-wrap gap-1.5">
              {items.map((s) => (
                <li
                  key={s}
                  className="rounded-[10px] border-[1.5px] border-line px-2.5 py-1 text-[13px] font-semibold"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Tile>
  );
}

export function EducationTile({
  education,
  programs,
  className = "",
}: {
  education: Education[];
  programs: Program[];
  className?: string;
}) {
  const [degree, ...school] = education;
  return (
    <Tile className={`gap-4 ${className}`}>
      <Label>Education</Label>
      <div>
        <p className="text-xl font-semibold leading-tight">{degree.degree}</p>
        <p className="text-[13px] text-muted">
          {degree.institution} · {degree.start}–{degree.end}
          {degree.note ? ` · ${degree.note}` : ""}
        </p>
      </div>
      <ul className="mt-auto space-y-1 text-[13px]">
        {programs.map((p) => (
          <li key={p.name} className="border-t border-line pt-1.5">
            {p.name}
          </li>
        ))}
        {school.map((e) => (
          <li key={e.degree} className="border-t border-line pt-1.5 text-muted">
            {e.degree}, {e.institution} ({e.start}–{e.end})
          </li>
        ))}
      </ul>
    </Tile>
  );
}

export function CertificationsTile({
  certifications,
  className = "",
}: {
  certifications: Certification[];
  className?: string;
}) {
  const shown = certifications.slice(0, 4);
  const rest = certifications.slice(4);
  const item = (c: Certification) => (
    <li key={c.name} className="border-t border-line py-1.5">
      <span className="block leading-snug">{c.name}</span>
      <span className="text-xs text-muted">{c.issuer}</span>
    </li>
  );
  return (
    <Tile className={className}>
      <Label>Certified</Label>
      <ul className="mt-3 text-[13px]">{shown.map(item)}</ul>
      {rest.length > 0 && (
        <details className="group mt-1 text-[13px]">
          <summary className="cursor-pointer list-none pt-1 font-semibold text-blue">
            <span className="group-open:hidden">+ {rest.length} more</span>
            <span className="hidden group-open:inline">Show fewer</span>
          </summary>
          <ul className="mt-1">{rest.map(item)}</ul>
        </details>
      )}
    </Tile>
  );
}

export function ContactTile({ profile, className = "" }: { profile: Profile; className?: string }) {
  const link =
    "inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-white/25 px-5 py-3 font-semibold transition-colors hover:border-white";
  return (
    <Tile
      tone="ink"
      id="contact"
      className={`flex-row flex-wrap items-center justify-between gap-6 p-9 ${className}`}
    >
      <div>
        <h2 className="text-[clamp(32px,4.4vw,60px)] font-extrabold leading-none tracking-[-0.035em]">
          Got something to build?
        </h2>
        <p className="mt-3 text-[#9a9a94]">{profile.email}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          <Mail className="size-4" /> Email me
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn <ArrowUpRight className="size-4" />
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
          GitHub <ArrowUpRight className="size-4" />
        </a>
      </div>
    </Tile>
  );
}
