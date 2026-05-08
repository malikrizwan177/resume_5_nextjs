import type { SkillItem } from "@/lib/types";
import { Reveal } from "@/components/portfolio/reveal";

function SkillRow({ name, percentage }: SkillItem) {
  return (
    <div className="rounded-lg border border-white/10 bg-primary/45 p-4 shadow-lg shadow-black/10">
      <div className="mb-3 flex flex-row justify-between">
        <p className="text-[17px] font-medium text-white/90">{name}</p>
        <p className="text-[15px] font-medium text-secondary">{percentage}%</p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/12">
        <div className="h-full rounded-full background-gradient" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export function Skills({ skills }: { skills: SkillItem[] }) {
  return (
    <section className="bg-primary-dark px-6 py-12 md:py-20 lg:px-32">
      <Reveal className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 md:flex-row">
        <div className="flex max-w-[580px] flex-col items-start justify-center gap-5">
          <p className="text-[20px] font-medium text-gradient">See All My Skills</p>
          <h2 className="text-[36px] font-semibold leading-tight md:text-[40px]">
            My Working Skills
          </h2>
          <p className="mr-0 leading-7 text-white/75 md:mr-20">
            My working skills are mainly related to web development that I&apos;ve
            practiced through React and production project work. I also have UI/UX
            awareness from Figma, MERN stack experience, Vue.js exposure, and
            deployment experience with GitHub and Vercel.
          </p>
        </div>

        <div className="grid w-full gap-4 md:min-w-[350px] md:max-w-[1000px]">
          {skills.map((skill) => (
            <SkillRow key={skill.name} {...skill} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
