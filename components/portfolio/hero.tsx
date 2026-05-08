import Image from "next/image";
import type { HeroContent } from "@/lib/types";
import { HeroShell } from "@/components/portfolio/hero-shell";
import { TypedRoles } from "@/components/portfolio/typed-roles";

export function Hero({ hero }: { hero: HeroContent }) {
  return (
    <HeroShell>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-aurora" aria-hidden="true" />
      <div className="hero-pointer-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex max-w-360 flex-col items-center justify-between gap-10 md:flex-row-reverse">
        <Image
          priority
          src={hero.image}
          alt={`${hero.name} profile photo`}
          width={590}
          height={513}
          sizes="(min-width: 1280px) 820px, (min-width: 1024px) 660px, (min-width: 768px) 505px, 100vw"
          className="h-auto w-auto max-w-full object-contain max-h-82 md:max-h-91 lg:max-h-105 xl:max-h-140 bg-transparent"
        />
        <div className="flex max-w-155 flex-col items-start justify-center gap-3 md:gap-5">
          <p className="hero-name text-[24px] font-medium md:text-[32px] lg:text-[36px]">
            Hello, I&apos;m {hero.name}
          </p>
          <h1 className="min-h-16 text-[42px] font-bold leading-tight text-gradient md:text-[50px] lg:min-h-20.5 lg:text-[64px]">
            <TypedRoles roles={hero.roles} />
          </h1>
          <p className="mr-0 leading-7 text-white/90 md:mr-20">{hero.intro}</p>
          <a
            href="#contact"
            className="background-gradient mt-10 rounded-full px-8 py-2 font-medium"
          >
            Hire me
          </a>
        </div>
      </div>
    </HeroShell>
  );
}
