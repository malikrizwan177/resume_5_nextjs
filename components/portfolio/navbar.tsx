"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = {
  name: string;
  link: string;
};

const navItems: NavItem[] = [
  { name: "Services", link: "#services" },
  { name: "Experience", link: "#experience" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
  { name: "Resume", link: "#resume" },
];

export function Navbar({ resumeUrl = "/resume/CV_main.pdf" }: { resumeUrl?: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (item: NavItem) => {
    if (item.link === "#resume") {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }

    document.querySelector(item.link)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40">
      <nav className="border-b border-white/10 bg-primary/95 px-5 py-4 text-[16px] shadow-lg shadow-black/10 backdrop-blur-md sm:px-8 lg:px-32">
        <div className="relative mx-auto flex max-w-[1440px] flex-row items-center justify-between">
          <Link
            href="/"
            className="hero-name flex cursor-pointer text-[18px] font-semibold tracking-[0.08em] text-secondary"
            onClick={() => setMobileMenuOpen(false)}
          >
            PORT<span className="text-white">folio</span>
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] p-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className="min-h-10 cursor-pointer rounded-full border-none bg-transparent px-4 text-[15px] text-white/78 outline-none hover:bg-white/[0.08] hover:text-white focus-visible:bg-white/10 lg:px-5"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex md:hidden">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="group flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] shadow-lg shadow-black/10 outline-none hover:bg-white/10 focus-visible:border-secondary"
            >
              <span
                className={`h-0.5 w-5 rounded-full bg-white transition ${
                  mobileMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-5 rounded-full bg-white transition ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-5 rounded-full bg-white transition ${
                  mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`mx-auto grid max-w-[1440px] overflow-hidden transition-all duration-300 md:hidden ${
            mobileMenuOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">
            <div className="rounded-lg border border-white/10 bg-primary-dark/95 p-2 shadow-2xl shadow-black/30">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    handleNavClick(item);
                    setMobileMenuOpen(false);
                  }}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between rounded-md border-none bg-transparent px-4 text-left text-[16px] text-white/82 outline-none hover:bg-white/[0.08] hover:text-white focus-visible:bg-white/10"
                >
                  <span>{item.name}</span>
                  <span className="text-secondary">/</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
