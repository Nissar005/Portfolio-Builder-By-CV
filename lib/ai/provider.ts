import { portfolioSchema } from "@/lib/schema";
import { Portfolio } from "@/types/portfolio";

const system = `You are a factual resume-to-portfolio editor. Return only a JSON object matching this shape: profile{name,title,summary,location?,email?,phone?,yearsOfExperience?}, skills:string[], experience:{company,role,location?,startDate,endDate,description:string[],achievements?:string[]}[], projects:{name,description,technologies:string[],impact?}[], education:{institution,degree,year?}[], certifications:string[], links:{github?,linkedin?,website?}, professionalProfile:{industry,careerLevel,primaryRole,secondaryRoles:string[],designStyle:"modern"|"developer"|"minimal"|"creative"}. Never invent facts, companies, dates, projects, metrics, or credentials. Omit unavailable facts. Improve wording only while preserving truth.`;

export async function analyzeResume(text: string): Promise<Portfolio> {
  const key=process.env.AI_API_KEY, url=process.env.AI_API_URL ?? "https://api.openai.com/v1/chat/completions", model=process.env.AI_MODEL ?? "gpt-4o-mini";
  if (!key) throw new Error("AI analysis is not configured. Add AI_API_KEY to enable resume analysis, or explore the sample portfolio.");
  const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${key}`},body:JSON.stringify({model,temperature:0.2,response_format:{type:"json_object"},messages:[{role:"system",content:system},{role:"user",content:`Resume text:\n${text.slice(0,30000)}`} ]})});
  if(!response.ok) throw new Error("Our AI service is temporarily unavailable. Please try again shortly.");
  const body=await response.json(); const content=body.choices?.[0]?.message?.content;
  if(typeof content!=="string") throw new Error("We couldn't structure this resume. Please try another file.");
  return portfolioSchema.parse(JSON.parse(content));
}
