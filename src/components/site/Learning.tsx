import type { Certification, Education, Program } from "@/types";
import { AgentLoopArt, CertificateArt, DashboardArt, RobotArmArt } from "@/components/art/scenes";
import { certificationsDetail, educationDetail, programDetail } from "@/lib/details";
import { DetailTile } from "./DetailTile";
import { SectionTitle } from "./ui";

export function Learning({
  education,
  programs,
  certifications,
}: {
  education: Education[];
  programs: Program[];
  certifications: Certification[];
}) {
  const degree = education[0];
  const [agentic, analytics] = programs;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-gap panel scroll-mt-4 bg-blue text-white"
    >
      <SectionTitle id="education-title">My education</SectionTitle>

      <div className="mt-10 flex flex-col gap-12 md:mt-[calc(var(--u)*4.4)] md:flex-row md:items-start md:gap-0">
        <DetailTile
          title={degree.degree}
          caption={`${degree.institution}, ${degree.start}\u2060–\u2060${degree.end}`}
          detail={educationDetail(education)}
          art={<RobotArmArt />}
          artClassName="aspect-square"
          className="md:w-[24.6%]"
        />
        <DetailTile
          title={agentic.name}
          caption={agentic.highlights[2]}
          detail={programDetail(agentic)}
          art={<AgentLoopArt />}
          artClassName="aspect-[165/216]"
          className="max-md:ml-auto max-md:w-[84%] md:ml-[3.7%] md:mt-[14%] md:w-[24.7%]"
        />
        <div className="flex flex-col gap-12 md:ml-[3.6%] md:mt-[3.2%] md:w-[43.4%] md:gap-[calc(var(--u)*2.6)]">
          <DetailTile
            title={analytics.name}
            caption={analytics.highlights[0]}
            detail={programDetail(analytics)}
            art={<DashboardArt />}
            artClassName="aspect-[186/144]"
            className="max-md:w-[84%] md:w-[64%]"
          />
          <DetailTile
            title={`${certifications.length} certifications`}
            caption={`Including ${certifications[0].name} and ${certifications[1].name}`}
            detail={certificationsDetail(certifications)}
            art={<CertificateArt />}
            artClassName="aspect-[144/113]"
            className="ml-auto max-md:w-[84%] md:w-[50%]"
          />
        </div>
      </div>
    </section>
  );
}
