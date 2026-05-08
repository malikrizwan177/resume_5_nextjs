import { z } from "zod";

const urlOrPath = z.string().min(1);

const serviceSchema = z.object({
  heading: z.string().min(1),
  description: z.string().min(1),
  image: urlOrPath,
  imageWhite: urlOrPath,
});

const skillSchema = z.object({
  name: z.string().min(1),
  percentage: z.coerce.number().min(0).max(100),
});

const experienceSchema = z.object({
  company: z.string().min(1),
  period: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
});

const projectSchema = z.object({
  image: urlOrPath,
  link: z.string().url(),
  description: z.string().min(1),
  gitLink: z.string().min(1),
});

const testimonialSchema = z.object({
  rating: z.coerce.number().min(1).max(5),
  review: z.string().min(1),
  image: urlOrPath,
  name: z.string().min(1),
  position: z.string().min(1),
  company: z.string().min(1),
});

export const portfolioContentSchema = z.object({
  hero: z.object({
    name: z.string().min(1),
    roles: z.array(z.string().min(1)).min(1),
    intro: z.string().min(1),
    image: urlOrPath,
    resumeUrl: urlOrPath,
  }),
  services: z.array(serviceSchema),
  skills: z.array(skillSchema),
  experiences: z.array(experienceSchema),
  projects: z.array(projectSchema),
  testimonials: z.array(testimonialSchema),
  contact: z.object({
    email: z.string().email(),
    phone: z.string().min(1),
    linkedin: z.string().url(),
    github: z.string().url(),
    summary: z.string().min(1),
  }),
});
