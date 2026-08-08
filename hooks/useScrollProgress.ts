"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/constants";

export function useScrollProgress() {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      const total = document.body.scrollHeight - window.innerHeight || 1;
      const p = Math.min(Math.max(y / total, 0), 1);
      setProgress(p);
      const idx = Math.round(p * (SECTIONS.length - 1));
      setActiveSection(Math.min(idx, SECTIONS.length - 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { scrollY, progress, activeSection };
}
