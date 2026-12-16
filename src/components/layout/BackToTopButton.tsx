"use client";

import { useEffect, useState } from "react";
import { HiArrowUp } from "react-icons/hi2";
import { useContent } from "@/i18n/provider";

export function BackToTopButton() {
  const { dict } = useContent();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={dict.ui.backToTop}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-ink/90 text-gold-light shadow-[0_8px_28px_-10px_rgba(214,166,62,0.6)] backdrop-blur transition-all duration-300 hover:border-gold-light hover:bg-gold hover:text-ink ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <HiArrowUp className="h-5 w-5" />
    </button>
  );
}
