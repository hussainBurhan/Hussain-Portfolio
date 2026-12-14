import type { Profile } from "@/types";
import { LocalTime } from "./LocalTime";

const QUICK_LINKS = [
  { href: "#skills", label: "Skills" },
  { href: "#works", label: "Works" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
];

const title = "display tracking-[0.01em] text-[clamp(22px,calc(var(--u)*1.9),30px)]";
const link = "inline-block py-1.5 underline-offset-4 hover:text-sun hover:underline";

export function SiteFooter({ profile }: { profile: Profile }) {
  return (
    <footer className="section-gap bg-blue px-5 pt-10 text-[15px] text-white md:px-[calc(var(--u)*2.8)] md:pt-[calc(var(--u)*3.4)]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[43fr_17fr_17fr_23fr]">
        <div className="max-md:col-span-2">
          <p className="display text-[clamp(26px,calc(var(--u)*2.5),40px)]">Email me for any queries</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block py-1 hover:text-sun md:mt-[calc(var(--u)*1.4)]"
          >
            <span className="display block text-[min(7.4vw,44px)] md:text-[calc(var(--u)*3.35)]">{profile.email}</span>
          </a>
        </div>

        <nav aria-label="Footer">
          <p className={title}>Quick links</p>
          <ul className="mt-4">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={title}>Follow</p>
          <ul className="mt-4">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="max-md:col-span-2">
          <p className={title}>Based in</p>
          <p className="mt-5 leading-relaxed">
            {profile.location}
            <br />
            <LocalTime timezone={profile.timezone} /> local time
          </p>
        </div>
      </div>

      <p className="mt-12 border-t border-white/30 py-5 text-center text-sm uppercase md:mt-[calc(var(--u)*5)]">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
