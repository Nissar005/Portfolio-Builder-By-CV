export type Template = "modern" | "developer" | "minimal" | "creative";
export type Portfolio = {
  profile: { name: string; title: string; summary: string; location?: string; email?: string; phone?: string; yearsOfExperience?: number };
  skills: string[];
  experience: { company: string; role: string; location?: string; startDate: string; endDate: string; description: string[]; achievements?: string[] }[];
  projects: { name: string; description: string; technologies: string[]; impact?: string }[];
  education: { institution: string; degree: string; year?: string }[];
  certifications: string[];
  links: { github?: string; linkedin?: string; website?: string };
  professionalProfile: { industry: string; careerLevel: string; primaryRole: string; secondaryRoles: string[]; designStyle: Template };
};
