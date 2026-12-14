import { Contact } from "@/components/site/Contact";
import { Experience } from "@/components/site/Experience";
import { Hero } from "@/components/site/Hero";
import { Learning } from "@/components/site/Learning";
import { MoreProjects } from "@/components/site/MoreProjects";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Skills } from "@/components/site/Skills";
import { Works, WORKS_COUNT } from "@/components/site/Works";
import { getPortfolioData } from "@/lib/data";

export default async function Home() {
  const data = await getPortfolioData();
  const { profile } = data;

  const recent = data.projects.filter((p) => p.featured).slice(0, WORKS_COUNT);
  const others = data.projects.filter((p) => !recent.includes(p));
  const stats = [...data.stats, { value: String(data.certifications.length), label: "Certifications earned" }];

  return (
    <div className="mx-auto max-w-[1600px] p-[var(--frame)]">
      <main>
        <Hero profile={profile} />
        <Skills skills={data.skills} profile={profile} />
        <Works projects={recent} stats={stats} />
        <Experience jobs={data.experience} />
        <MoreProjects projects={others} />
        <Learning education={data.education} programs={data.programs} certifications={data.certifications} />
        <Contact profile={profile} />
      </main>
      <SiteFooter profile={profile} />
    </div>
  );
}
