import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LifeLink Pakistan — Every Drop Tells a Story",
  description:
    "An interactive storytelling experience raising awareness about voluntary blood donation in Pakistan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink-950 text-cream-100 overflow-x-hidden font-body">{children}</body>
    </html>
  );
}
