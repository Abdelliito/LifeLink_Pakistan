"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
}

export function Counter({ target, suffix = "", prefix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView<HTMLSpanElement>(0.3);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCount(target);
      return;
    }
    const duration = 2200;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
