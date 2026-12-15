import { Experience } from "@/components/site/Experience";
import { Hero } from "@/components/site/Hero";
import { Impact } from "@/components/site/Impact";
import { Learning } from "@/components/site/Learning";
import { Manifesto } from "@/components/site/Manifesto";
import { RevealObserver } from "@/components/site/RevealObserver";
import { MoreWork } from "@/components/site/MoreWork";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Stack } from "@/components/site/Stack";
import { Ticker } from "@/components/site/Ticker";
import { Work } from "@/components/site/Work";
import { getPortfolioData } from "@/lib/data";

export default async function Home() {
  const data = await getPortfolioData();
  const { profile } = data;

  const featured = data.projects.filter((p) => p.featured);
  const others = data.projects.filter((p) => !p.featured);
  // data.json lists the newest job first; the earliest start is when the career began.
  const since = data.experience.at(-1)?.start.split(" ").at(-1) ?? "";

  return (
    <>
      <Ticker />
      <SiteHeader profile={profile} />
      <main>
        <Hero profile={profile} since={since} />
        <Manifesto intro={profile.intro} />
        <Stack skills={data.skills} />
        <Impact stats={data.stats} certifications={data.certifications.length} />
        <Work projects={featured} />
        <MoreWork projects={others} />
        <Experience jobs={data.experience} />
        <Learning education={data.education} programs={data.programs} certifications={data.certifications} />
      </main>
      <SiteFooter profile={profile} />
      <RevealObserver />
    </>
  );
}
