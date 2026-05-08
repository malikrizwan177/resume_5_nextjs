"use client";

import axios from "axios";
import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import { updatePortfolioContent } from "@/app/dashboard/actions";
import type {
  ContactContent,
  ExperienceItem,
  HeroContent,
  PortfolioContent,
  ProjectItem,
  ServiceItem,
  SkillItem,
  TestimonialItem,
} from "@/lib/types";

type Tab = "hero" | "services" | "skills" | "experience" | "projects" | "testimonials" | "contact";

const tabs: { id: Tab; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

const blankService: ServiceItem = {
  heading: "",
  description: "",
  image: "/icons/Graphic_Design.webp",
  imageWhite: "/icons/Graphic_Design_White.webp",
};

const blankSkill: SkillItem = { name: "", percentage: 50 };

const blankExperience: ExperienceItem = {
  company: "",
  period: "",
  role: "",
  description: "",
};

const blankProject: ProjectItem = {
  image: "/images/resume_4.webp",
  link: "https://example.com",
  description: "",
  gitLink: "https://github.com/malikrizwan177",
};

const blankTestimonial: TestimonialItem = {
  rating: 5,
  review: "",
  image: "/icons/profile.webp",
  name: "",
  position: "",
  company: "",
};

type MediaFieldProps = {
  label: string;
  value: string;
  folder: string;
  accept?: string;
  onChange: (value: string) => void;
};

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-white/70">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-white/10 bg-primary-dark px-4 py-3 text-white outline-none focus:border-secondary"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-white/70">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-white/10 bg-primary-dark px-4 py-3 text-white outline-none focus:border-secondary"
      />
    </label>
  );
}

function MediaField({ label, value, folder, accept = "image/*", onChange }: MediaFieldProps) {
  const [uploading, setUploading] = useState(false);
  const isImage = value.match(/\.(png|jpe?g|webp|gif|svg)$/i) || value.includes("image/upload");

  async function handleUpload(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    setUploading(true);
    try {
      const response = await axios.post<{ url: string }>("/api/media/upload", formData);
      onChange(response.data.url);
    } catch (error) {
      console.error("Upload failed", error);
      alert("Upload failed. Check Cloudinary env variables and try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="flex min-h-24 w-full items-center justify-center overflow-hidden rounded-md border border-white/10 bg-primary-dark md:w-40">
          {isImage ? (
            <Image src={value} alt="" width={160} height={96} className="h-24 w-full object-contain p-2" />
          ) : (
            <span className="px-3 text-center text-sm text-white/55">File</span>
          )}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-white/70">{label}</p>
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="mt-2 w-full rounded-md border border-white/10 bg-primary-dark px-4 py-3 text-white outline-none focus:border-secondary"
          />
          <label className="mt-3 inline-flex min-h-10 cursor-pointer items-center rounded-full border border-white/10 px-4 text-sm text-white/80 hover:border-secondary">
            {uploading ? "Uploading..." : "Upload file"}
            <input
              type="file"
              accept={accept}
              disabled={uploading}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void handleUpload(file);
                event.target.value = "";
              }}
              className="hidden"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-white/10 bg-primary p-5 shadow-xl shadow-black/10 lg:p-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-6 grid gap-5">{children}</div>
    </section>
  );
}

export function ContentManager({ initialContent, saved }: { initialContent: PortfolioContent; saved?: boolean }) {
  const [content, setContent] = useState(initialContent);
  const [activeTab, setActiveTab] = useState<Tab>("hero");
  const [isPending, startTransition] = useTransition();
  const serialized = useMemo(() => JSON.stringify(content), [content]);

  const updateHero = <K extends keyof HeroContent>(key: K, value: HeroContent[K]) => {
    setContent((current) => ({ ...current, hero: { ...current.hero, [key]: value } }));
  };

  const updateContact = <K extends keyof ContactContent>(key: K, value: ContactContent[K]) => {
    setContent((current) => ({ ...current, contact: { ...current.contact, [key]: value } }));
  };

  const updateArray = <T, K extends keyof T>(
    section: keyof Pick<PortfolioContent, "services" | "skills" | "experiences" | "projects" | "testimonials">,
    index: number,
    key: K,
    value: T[K],
  ) => {
    setContent((current) => {
      const items = [...(current[section] as T[])];
      items[index] = { ...items[index], [key]: value };
      return { ...current, [section]: items };
    });
  };

  const addItem = (
    section: keyof Pick<PortfolioContent, "services" | "skills" | "experiences" | "projects" | "testimonials">,
    item: ServiceItem | SkillItem | ExperienceItem | ProjectItem | TestimonialItem,
  ) => {
    setContent((current) => ({ ...current, [section]: [...current[section], item] }));
  };

  const removeItem = (
    section: keyof Pick<PortfolioContent, "services" | "skills" | "experiences" | "projects" | "testimonials">,
    index: number,
  ) => {
    setContent((current) => ({
      ...current,
      [section]: current[section].filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-semibold">Portfolio Content</h1>
          <p className="mt-2 max-w-2xl text-white/70">
            Manage the content, images, resume file, projects, testimonials, and contact
            details shown on the public portfolio.
          </p>
        </div>
        {saved ? (
          <p className="rounded-full border border-green-400/40 px-4 py-2 text-green-200">Saved</p>
        ) : null}
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto rounded-lg border border-white/10 bg-primary p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap rounded-md px-4 py-2 text-sm ${
              activeTab === tab.id
                ? "background-gradient text-white"
                : "text-white/70 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form
        action={(formData) => {
          startTransition(() => {
            void updatePortfolioContent(formData);
          });
        }}
        className="mt-6"
      >
        <input type="hidden" name="content" value={serialized} />

        {activeTab === "hero" ? (
          <Panel title="Hero">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" value={content.hero.name} onChange={(value) => updateHero("name", value)} />
              <Field
                label="Roles (comma separated)"
                value={content.hero.roles.join(", ")}
                onChange={(value) =>
                  updateHero(
                    "roles",
                    value
                      .split(",")
                      .map((role) => role.trim())
                      .filter(Boolean),
                  )
                }
              />
            </div>
            <TextArea label="Intro" value={content.hero.intro} onChange={(value) => updateHero("intro", value)} />
            <MediaField
              label="Profile Image"
              value={content.hero.image}
              folder="hero"
              onChange={(value) => updateHero("image", value)}
            />
            <MediaField
              label="Resume File"
              value={content.hero.resumeUrl}
              folder="resume"
              accept=".pdf,application/pdf"
              onChange={(value) => updateHero("resumeUrl", value)}
            />
          </Panel>
        ) : null}

        {activeTab === "services" ? (
          <Panel title="Services">
            {content.services.map((item, index) => (
              <div key={`${item.heading}-${index}`} className="grid gap-4 rounded-lg border border-white/10 p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium text-white/80">Service {index + 1}</p>
                  <button type="button" onClick={() => removeItem("services", index)} className="text-sm text-red-200">
                    Remove
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Heading" value={item.heading} onChange={(value) => updateArray<ServiceItem, "heading">("services", index, "heading", value)} />
                  <MediaField label="Default Icon" value={item.image} folder="services" onChange={(value) => updateArray<ServiceItem, "image">("services", index, "image", value)} />
                </div>
                <MediaField label="Hover/White Icon" value={item.imageWhite} folder="services" onChange={(value) => updateArray<ServiceItem, "imageWhite">("services", index, "imageWhite", value)} />
                <TextArea label="Description" value={item.description} onChange={(value) => updateArray<ServiceItem, "description">("services", index, "description", value)} />
              </div>
            ))}
            <button type="button" onClick={() => addItem("services", blankService)} className="rounded-full border border-white/10 px-5 py-2 text-white/80 hover:border-secondary">
              Add Service
            </button>
          </Panel>
        ) : null}

        {activeTab === "skills" ? (
          <Panel title="Skills">
            {content.skills.map((item, index) => (
              <div key={`${item.name}-${index}`} className="grid gap-4 rounded-lg border border-white/10 p-4 md:grid-cols-[1fr_160px_auto] md:items-end">
                <Field label="Skill" value={item.name} onChange={(value) => updateArray<SkillItem, "name">("skills", index, "name", value)} />
                <Field label="Percentage" type="number" value={item.percentage} onChange={(value) => updateArray<SkillItem, "percentage">("skills", index, "percentage", Number(value))} />
                <button type="button" onClick={() => removeItem("skills", index)} className="rounded-full border border-red-300/30 px-4 py-3 text-sm text-red-100">
                  Remove
                </button>
              </div>
            ))}
            <button type="button" onClick={() => addItem("skills", blankSkill)} className="rounded-full border border-white/10 px-5 py-2 text-white/80 hover:border-secondary">
              Add Skill
            </button>
          </Panel>
        ) : null}

        {activeTab === "experience" ? (
          <Panel title="Experience">
            {content.experiences.map((item, index) => (
              <div key={`${item.company}-${index}`} className="grid gap-4 rounded-lg border border-white/10 p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium text-white/80">Experience {index + 1}</p>
                  <button type="button" onClick={() => removeItem("experiences", index)} className="text-sm text-red-200">
                    Remove
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <Field label="Company" value={item.company} onChange={(value) => updateArray<ExperienceItem, "company">("experiences", index, "company", value)} />
                  <Field label="Period" value={item.period} onChange={(value) => updateArray<ExperienceItem, "period">("experiences", index, "period", value)} />
                  <Field label="Role" value={item.role} onChange={(value) => updateArray<ExperienceItem, "role">("experiences", index, "role", value)} />
                </div>
                <TextArea label="Description" value={item.description} onChange={(value) => updateArray<ExperienceItem, "description">("experiences", index, "description", value)} />
              </div>
            ))}
            <button type="button" onClick={() => addItem("experiences", blankExperience)} className="rounded-full border border-white/10 px-5 py-2 text-white/80 hover:border-secondary">
              Add Experience
            </button>
          </Panel>
        ) : null}

        {activeTab === "projects" ? (
          <Panel title="Projects">
            {content.projects.map((item, index) => (
              <div key={`${item.description}-${index}`} className="grid gap-4 rounded-lg border border-white/10 p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium text-white/80">Project {index + 1}</p>
                  <button type="button" onClick={() => removeItem("projects", index)} className="text-sm text-red-200">
                    Remove
                  </button>
                </div>
                <MediaField label="Project Image" value={item.image} folder="projects" onChange={(value) => updateArray<ProjectItem, "image">("projects", index, "image", value)} />
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Project URL" value={item.link} onChange={(value) => updateArray<ProjectItem, "link">("projects", index, "link", value)} />
                  <Field label="GitHub URL" value={item.gitLink} onChange={(value) => updateArray<ProjectItem, "gitLink">("projects", index, "gitLink", value)} />
                </div>
                <TextArea label="Description" value={item.description} onChange={(value) => updateArray<ProjectItem, "description">("projects", index, "description", value)} />
              </div>
            ))}
            <button type="button" onClick={() => addItem("projects", blankProject)} className="rounded-full border border-white/10 px-5 py-2 text-white/80 hover:border-secondary">
              Add Project
            </button>
          </Panel>
        ) : null}

        {activeTab === "testimonials" ? (
          <Panel title="Testimonials">
            {content.testimonials.map((item, index) => (
              <div key={`${item.name}-${index}`} className="grid gap-4 rounded-lg border border-white/10 p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium text-white/80">Testimonial {index + 1}</p>
                  <button type="button" onClick={() => removeItem("testimonials", index)} className="text-sm text-red-200">
                    Remove
                  </button>
                </div>
                <div className="grid gap-4 md:grid-cols-4">
                  <Field label="Name" value={item.name} onChange={(value) => updateArray<TestimonialItem, "name">("testimonials", index, "name", value)} />
                  <Field label="Position" value={item.position} onChange={(value) => updateArray<TestimonialItem, "position">("testimonials", index, "position", value)} />
                  <Field label="Company" value={item.company} onChange={(value) => updateArray<TestimonialItem, "company">("testimonials", index, "company", value)} />
                  <Field label="Rating" type="number" value={item.rating} onChange={(value) => updateArray<TestimonialItem, "rating">("testimonials", index, "rating", Number(value))} />
                </div>
                <MediaField label="Profile Image" value={item.image} folder="testimonials" onChange={(value) => updateArray<TestimonialItem, "image">("testimonials", index, "image", value)} />
                <TextArea label="Review" rows={5} value={item.review} onChange={(value) => updateArray<TestimonialItem, "review">("testimonials", index, "review", value)} />
              </div>
            ))}
            <button type="button" onClick={() => addItem("testimonials", blankTestimonial)} className="rounded-full border border-white/10 px-5 py-2 text-white/80 hover:border-secondary">
              Add Testimonial
            </button>
          </Panel>
        ) : null}

        {activeTab === "contact" ? (
          <Panel title="Contact">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Email" value={content.contact.email} onChange={(value) => updateContact("email", value)} />
              <Field label="Phone" value={content.contact.phone} onChange={(value) => updateContact("phone", value)} />
              <Field label="LinkedIn" value={content.contact.linkedin} onChange={(value) => updateContact("linkedin", value)} />
              <Field label="GitHub" value={content.contact.github} onChange={(value) => updateContact("github", value)} />
            </div>
            <TextArea label="Summary" value={content.contact.summary} onChange={(value) => updateContact("summary", value)} />
          </Panel>
        ) : null}

        <div className="sticky bottom-4 mt-6 flex justify-end">
          <button
            disabled={isPending}
            className="background-gradient rounded-full px-8 py-3 font-medium shadow-xl shadow-black/20 disabled:opacity-60"
          >
            {isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
