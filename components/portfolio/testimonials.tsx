"use client";

import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { TestimonialItem } from "@/lib/types";
import { Reveal } from "@/components/portfolio/reveal";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function ReviewCard({ rating, review, image, name, position, company }: TestimonialItem) {
  return (
    <article className="flex h-full cursor-grab flex-col justify-between rounded-lg border border-white/10 bg-primary-dark p-6 shadow-xl shadow-black/10">
      <div>
        <div className="flex flex-row items-center justify-between gap-4">
          <div className="flex flex-row items-center gap-2">
            {Array.from({ length: rating }).map((_, i) => (
              <Image
                key={`${name}-rating-${i}`}
                src="/icons/round-star.webp"
                alt=""
                width={24}
                height={24}
                className="h-5 w-5"
              />
            ))}
          </div>
          <p className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/75">
            {rating}.0
          </p>
        </div>
        <p className="mt-6 text-[16px] leading-7 text-white/82">{review}</p>
      </div>

      <div className="mt-8 flex flex-row items-center gap-4 border-t border-white/10 pt-5">
        <Image
          src={image}
          alt=""
          width={46}
          height={46}
          className="rounded-full border border-white/10"
        />
        <div>
          <p className="text-[18px] font-medium">{name}</p>
          <p className="text-sm text-white/65">
            {position}, {company}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials({ testimonials }: { testimonials: TestimonialItem[] }) {
  return (
    <>
      <section className="bg-primary px-6 py-12 md:py-20 lg:px-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto flex max-w-3xl flex-col items-start justify-center gap-3 text-left md:items-center md:text-center">
            <p className="text-[20px] font-medium text-gradient">Testimonial</p>
            <h2 className="text-[36px] font-semibold leading-tight md:text-[40px]">
              Awesome Clients Feedback
            </h2>
            <p className="max-w-2xl leading-7 text-white/75">
              Feedback from people I&apos;ve worked with across internships, client work,
              and production teams.
            </p>
          </div>

          <Reveal className="relative mt-12 md:mt-16">
            <Swiper
              direction="horizontal"
              navigation={{ prevEl: "#testimonial-left", nextEl: "#testimonial-right" }}
              slidesPerView={1}
              spaceBetween={22}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true }}
              modules={[Autoplay, Navigation, Pagination]}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                  spaceBetween: 24,
                },
                1280: {
                  slidesPerView: 3,
                  spaceBetween: 28,
                },
              }}
              className="testimonial-swiper !pb-12"
            >
              {testimonials.map((review) => (
                <SwiperSlide key={`${review.name}-${review.company}`} className="h-auto">
                  <ReviewCard {...review} />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 hidden items-center justify-between lg:flex">
              <button
                type="button"
                id="testimonial-left"
                aria-label="Previous testimonial"
                className="background-gradient pointer-events-auto -ml-6 rounded-full p-4 shadow-xl shadow-black/25 outline outline-4 outline-white hover:outline-secondary"
              >
                <Image src="/icons/arrow-left.webp" alt="" width={18} height={18} />
              </button>
              <button
                type="button"
                id="testimonial-right"
                aria-label="Next testimonial"
                className="background-gradient pointer-events-auto -mr-6 rounded-full p-4 shadow-xl shadow-black/25 outline outline-4 outline-white hover:outline-secondary"
              >
                <Image src="/icons/arrow-right.webp" alt="" width={18} height={18} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
      <div className="bg-primary-dark py-10 md:py-20" />
    </>
  );
}
