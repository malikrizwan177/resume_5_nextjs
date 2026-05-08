import Image from "next/image";
import type { ServiceItem } from "@/lib/types";
import { Reveal } from "@/components/portfolio/reveal";

export function Services({ services }: { services: ServiceItem[] }) {
  return (
    <section id="services" className="bg-primary px-6 py-12 md:py-18 lg:px-28">
      <div className="mx-auto max-w-360">
        <Reveal>
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="text-[20px] font-medium text-gradient">Services I Provide</p>
            <h2 className="text-[36px] font-semibold leading-tight md:text-[40px]">
              My Services
            </h2>
            <p className="max-w-5xl leading-7 text-white/75">
              Focused frontend and full-stack support for fast, maintainable, and
              production-ready web experiences.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((item, index) => (
            <Reveal key={item.heading} delay={80 * index}>
              <article className="group flex min-h-70 flex-col justify-between rounded-lg border border-white/10 bg-primary-dark/55 p-6 shadow-xl shadow-black/10 hover:-translate-y-1 hover:border-secondary/70 hover:bg-primary-dark">
                <div>
                  <div className="background-gradient flex h-14 w-14 items-center justify-center rounded-lg shadow-lg shadow-black/20">
                    <Image
                      src={item.imageWhite}
                      alt=""
                      width={34}
                      height={34}
                      className="h-8.5 w-8.5 object-contain"
                    />
                  </div>
                  <h3 className="mt-7 text-[22px] font-semibold leading-snug">
                    {item.heading}
                  </h3>
                  <p className="mt-4 leading-7 text-white/72">{item.description}</p>
                </div>
                <div className="mt-8 h-px w-full bg-white/10">
                  <div className="h-px w-12 bg-secondary transition-all duration-300 group-hover:w-full" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
