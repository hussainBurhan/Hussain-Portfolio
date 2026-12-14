import type { Profile } from "@/types";
import { AppArt, CloudArt, NeuralArt } from "@/components/art/scenes";
import { RevealPill, SectionTitle } from "./ui";

/** The three cards, and which groups of `skills` in data.json each one lists. */
const CARDS = [
  {
    title: "AI & ML",
    groups: ["AI & ML"],
    Art: NeuralArt,
    ratio: "aspect-[216/174]",
    offset: "md:mt-[calc(var(--u)*6.4)]",
  },
  {
    title: "Backend & frontend",
    groups: ["Backend", "Frontend"],
    Art: AppArt,
    ratio: "aspect-[216/298] max-md:aspect-[4/5]",
    offset: "md:-mt-[calc(var(--u)*2)]",
  },
  {
    title: "Data, cloud & automation",
    groups: ["Data & Cloud", "Automation"],
    Art: CloudArt,
    ratio: "aspect-[216/236]",
  },
];

export function Skills({ skills, profile }: { skills: Record<string, string[]>; profile: Profile }) {
  const background = profile.intro.split(". ").slice(1).join(". ");

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-gap scroll-mt-10">
      <SectionTitle id="skills-title">My skills</SectionTitle>

      <div className="mt-10 grid gap-x-[4.2%] gap-y-12 md:mt-0 md:grid-cols-3 md:items-start">
        {CARDS.map(({ title, groups, Art, ratio, offset }, i) => (
          <div key={title} className={i === 2 ? "max-md:contents" : offset}>
            {i === 2 && <p className="copy mb-[calc(var(--u)*3.2)] text-body max-md:order-first max-md:mb-0">{background}</p>}
            <article className="group relative">
              <div className={`relative overflow-hidden ${ratio}`}>
                <Art />
                <RevealPill label="See works" />
              </div>
              <h3 className="mt-6">
                <a href="#works" className="stretched display block text-[clamp(28px,calc(var(--u)*2.7),43px)] leading-[0.85]">
                  {title}
                </a>
              </h3>
              <p className="copy mt-4 text-body">{groups.flatMap((g) => skills[g] ?? []).join(", ")}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
