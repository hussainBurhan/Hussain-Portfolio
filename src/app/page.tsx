import { getPortfolioData } from "@/lib/data";
import { ProjectTile } from "@/components/bento/ProjectTile";
import { MoreProjectsTile } from "@/components/bento/MoreProjectsTile";
import {
  CertificationsTile,
  ContactTile,
  EducationTile,
  ExperienceTile,
  IntroTile,
  LocationTile,
  PhotoTile,
  StackTile,
  StatTile,
} from "@/components/bento/Tiles";

export default async function Home() {
  const data = await getPortfolioData();
  const { profile, stats } = data;
  const featured = data.projects.filter((p) => p.featured);
  const others = data.projects.filter((p) => !p.featured);
  const [p0, p1, p2, p3, p4] = featured;

  const wide = "col-span-2";

  return (
    <main className="mx-auto max-w-[1240px] p-3 sm:p-5">
      <div className="grid grid-flow-dense auto-rows-[minmax(150px,auto)] sm:auto-rows-[minmax(170px,auto)] grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4">
        <IntroTile profile={profile} className={`${wide} lg:row-span-2`} />
        <PhotoTile profile={profile} className="col-span-2 row-span-2 sm:col-span-1" />
        {stats[0] && <StatTile stat={stats[0]} />}
        <LocationTile profile={profile} />

        {p0 && <ProjectTile project={p0} highlight className={wide} />}
        {stats[1] && <StatTile stat={stats[1]} />}
        {stats[2] && <StatTile stat={stats[2]} />}

        {p1 && <ProjectTile project={p1} className={wide} />}
        {p2 && <ProjectTile project={p2} className={wide} />}

        <ExperienceTile jobs={data.experience} className={`${wide} lg:row-span-2`} />
        {p3 && <ProjectTile project={p3} className={wide} />}
        {p4 && <ProjectTile project={p4} className={wide} />}

        <StackTile skills={data.skills} className={wide} />
        <EducationTile education={data.education} programs={data.programs} className="col-span-2 sm:col-span-1" />
        <CertificationsTile certifications={data.certifications} className="col-span-2 sm:col-span-1" />

        <MoreProjectsTile projects={others} className={`${wide} lg:col-span-4`} />
        <ContactTile profile={profile} className={`${wide} lg:col-span-4`} />
      </div>

      <footer className="flex justify-between px-2 py-6 text-xs text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
      </footer>
    </main>
  );
}
