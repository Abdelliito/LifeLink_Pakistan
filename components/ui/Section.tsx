"use client";

import { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function Section({ id, children, className = "", ariaLabel }: SectionProps) {
  const { ref, inView } = useInView<HTMLElement>(0.08);
  return (
    <section
      id={id}
      ref={ref}
      aria-label={ariaLabel}
      data-inview={inView}
      className={`relative ${inView ? "section-visible" : ""} ${className}`}
      style={{ opacity: inView ? 1 : 0, transition: "opacity 0.8s ease" }}
    >
      {children}
    </section>
  );
}
