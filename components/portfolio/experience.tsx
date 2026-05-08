import type { ExperienceItem } from "@/lib/types";
import { Reveal } from "@/components/portfolio/reveal";

export function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  return (
    <section id="experience" className="bg-primary px-6 py-12 md:py-20 lg:px-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-center text-[20px] font-medium text-gradient">
          Works & Description
        </p>
        <h2 className="text-center text-[36px] font-semibold leading-tight md:text-[40px]">
          My Work Experience
        </h2>

        <Reveal className="mx-auto mt-12 max-w-5xl">
          <div className="relative space-y-6 before:absolute before:bottom-8 before:left-5 before:top-8 before:w-px before:bg-white/12 md:before:left-6">
            {experiences.map((item, index) => (
              <article
                key={`${item.company}-${item.period}`}
                className="group relative grid gap-4 pl-14 md:grid-cols-[0.8fr_1.2fr] md:gap-8 md:pl-20"
              >
                <div className="absolute left-[11px] top-7 h-5 w-5 rounded-full border-4 border-primary background-gradient shadow-lg shadow-black/25 md:left-[15px]" />

                <div className="rounded-lg border border-white/10 bg-primary-dark/45 p-5 shadow-lg shadow-black/10 transition group-hover:border-secondary/50">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-secondary">
                      {item.period}
                    </span>
                    <span className="text-sm text-white/45">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 text-[22px] font-semibold leading-snug md:text-[25px]">
                    {item.company}
                  </h3>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 transition group-hover:border-white/20">
                  <p className="text-[21px] font-medium text-gradient md:text-[25px]">
                    {item.role}
                  </p>
                  <p className="mt-4 leading-7 text-white/75">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
