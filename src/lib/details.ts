import type { Certification, Detail, Education, Program, Project } from "@/types";

export function projectDetail(p: Project): Detail {
  return {
    eyebrow: p.tag,
    title: p.name,
    meta: `${p.client} · ${p.role} · ${p.company}`,
    points: p.highlights.map((text) => ({ text })),
    tags: p.stack,
  };
}

export function programDetail(p: Program): Detail {
  return { eyebrow: "Programme", title: p.name, points: p.highlights.map((text) => ({ text })) };
}

export function educationDetail(education: Education[]): Detail {
  return {
    eyebrow: "Education",
    title: education[0].degree,
    points: education.map((e) => ({
      text: e.degree,
      note: [e.institution, `${e.start}–${e.end}`, e.note].filter(Boolean).join(" · "),
    })),
  };
}

export function certificationsDetail(certifications: Certification[]): Detail {
  return {
    eyebrow: "Certified",
    title: `${certifications.length} certifications`,
    points: certifications.map((c) => ({ text: c.name, note: c.issuer })),
  };
}
