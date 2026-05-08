"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="background-gradient fixed bottom-6 right-6 z-30 rounded-full p-3 shadow-xl"
    >
      <Image src="/icons/up-arrow.webp" alt="" width={24} height={24} />
    </button>
  );
}
