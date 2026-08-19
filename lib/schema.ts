import { z } from "zod";

// Models answer with loose types ("6", "6+ years"), so numbers are parsed from text
// and every collection falls back to an empty list instead of failing validation.
const years = z.preprocess(value => {
  if (typeof value === "number") return value;
  if (typeof value === "string") { const match = value.match(/\d+([.]\d+)?/); return match ? Number(match[0]) : undefined; }
  return undefined;
}, z.number().nonnegative().optional());

const text = z.string();
const list = <T extends z.ZodTypeAny>(item: T) => z.array(item).default([]);

export const portfolioSchema = z.object({
  profile: z.object({ name: text.min(1), title: text.min(1), summary: text.min(1), location: text.optional(), email: text.optional(), phone: text.optional(), yearsOfExperience: years }),
  skills: list(text),
  experience: list(z.object({ company: text, role: text, location: text.optional(), startDate: text, endDate: text, description: list(text), achievements: list(text).optional() })),
  projects: list(z.object({ name: text, description: text, technologies: list(text), impact: text.optional() })),
  education: list(z.object({ institution: text, degree: text, year: text.optional() })),
  certifications: list(text),
  links: z.object({ github: text.optional(), linkedin: text.optional(), website: text.optional() }).default({}),
  professionalProfile: z.object({ industry: text.default(""), careerLevel: text.default(""), primaryRole: text.default(""), secondaryRoles: list(text), designStyle: z.enum(["modern", "developer", "minimal", "creative"]).default("modern") }).default({}),
});
