"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function Button({ children, variant = "primary", className = "", ...rest }: ButtonProps) {
  const base =
    "text-sm tracking-[0.15em] uppercase transition-all duration-300 rounded-sm font-body font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson-300";

  const styles =
    variant === "primary"
      ? "animate-glow px-8 py-4 bg-crimson-500 hover:bg-crimson-400 text-cream-50"
      : "px-5 py-2 border border-crimson-500/60 text-crimson-300 hover:bg-crimson-500/10";

  return (
    <button className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </button>
  );
}
