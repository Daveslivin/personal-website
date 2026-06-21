import resumeData from "./resume.json";

export interface Experience {
  role: string;
  company: string;
  logo?: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export const resumeHeader = resumeData.resumeHeader;
export const professionalSummary = resumeData.professionalSummary;
export const coreSkills: SkillGroup[] = resumeData.coreSkills;
export const experience: Experience[] = resumeData.experience;
export const education: Education[] = resumeData.education;
export const certifications: Certification[] = resumeData.certifications;

export const skills = coreSkills.flatMap((group) =>
  group.skills.map((skill) => `${group.label}: ${skill}`),
);
