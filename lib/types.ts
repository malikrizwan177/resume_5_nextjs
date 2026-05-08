export type HeroContent = {
  name: string;
  roles: string[];
  intro: string;
  image: string;
  resumeUrl: string;
};

export type ServiceItem = {
  heading: string;
  description: string;
  image: string;
  imageWhite: string;
};

export type SkillItem = {
  name: string;
  percentage: number;
};

export type ExperienceItem = {
  company: string;
  period: string;
  role: string;
  description: string;
};

export type ProjectItem = {
  image: string;
  link: string;
  description: string;
  gitLink: string;
};

export type TestimonialItem = {
  rating: number;
  review: string;
  image: string;
  name: string;
  position: string;
  company: string;
};

export type ContactContent = {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
};

export type PortfolioContent = {
  hero: HeroContent;
  services: ServiceItem[];
  skills: SkillItem[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  contact: ContactContent;
};

export type ContactMessageInput = {
  firstName: string;
  lastName: string;
  email: string;
  budget: number;
  message: string;
};
