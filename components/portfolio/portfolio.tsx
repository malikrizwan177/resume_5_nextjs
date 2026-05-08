"use client";

import Image from "next/image";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { ProjectItem } from "@/lib/types";
import { Reveal } from "@/components/portfolio/reveal";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function Portfolio({ projects }: { projects: ProjectItem[] }) {
  if (!projects.length) return null;

  return (
    <section id="projects" className="bg-primary-dark px-6 py-12 md:py-20 lg:px-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-center text-[20px] font-medium text-gradient">
          Works & Portfolio
        </p>
        <h2 className="text-center text-[40px] font-semibold">My Projects</h2>

        <Reveal className="relative mt-10 md:mt-16">
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={22}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: "#portfolio-left",
              nextEl: "#portfolio-right",
            }}
            breakpoints={{
              1024: {
                slidesPerView: 2,
                spaceBetween: 28,
              },
            }}
            className="portfolio-swiper !pb-12"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={`${project.description}-${index}`} className="h-auto">
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-primary shadow-xl shadow-black/10">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.link}
                    className="relative block aspect-[16/10] overflow-hidden bg-primary-dark"
                    aria-label={`Open project ${index + 1}`}
                  >
                    <Image
                      src={project.image}
                      alt={`Project ${index + 1}`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                    />
                  </a>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-5 md:p-6">
                    <p className="min-h-[84px] text-[17px] leading-7 text-white/82 md:text-[18px]">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-secondary hover:text-white"
                      >
                        View Project
                      </a>
                      <a
                        href={project.gitLink === "blucomm" ? undefined : project.gitLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-disabled={project.gitLink === "blucomm"}
                        className={`background-gradient flex min-h-10 flex-row items-center justify-center gap-2 rounded-full px-5 text-sm font-medium ${
                          project.gitLink === "blucomm"
                            ? "pointer-events-none text-red-100 opacity-75"
                            : "text-white"
                        }`}
                      >
                        {project.gitLink === "blucomm" ? "Code unavailable" : "Source Code"}
                        <Image
                          src="/icons/github.webp"
                          alt=""
                          width={18}
                          height={18}
                          className="rounded-xl bg-white p-[0.1rem]"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 hidden items-center justify-between lg:flex">
            <button
              type="button"
              id="portfolio-left"
              aria-label="Previous project"
              className="background-gradient pointer-events-auto -ml-6 rounded-full p-4 shadow-xl shadow-black/25 outline outline-4 outline-white hover:outline-secondary"
            >
              <Image src="/icons/arrow-left.webp" alt="" width={18} height={18} />
            </button>
            <button
              type="button"
              id="portfolio-right"
              aria-label="Next project"
              className="background-gradient pointer-events-auto -mr-6 rounded-full p-4 shadow-xl shadow-black/25 outline outline-4 outline-white hover:outline-secondary"
            >
              <Image src="/icons/arrow-right.webp" alt="" width={18} height={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
