"use client";

import dynamic from "next/dynamic";
import { useCallback } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Nav } from "@/components/ui/Nav";
import { ProgressIndicator } from "@/components/ui/ProgressIndicator";
import { Hero } from "@/components/story/Hero";
import { Question } from "@/components/story/Question";
import { Reality } from "@/components/story/Reality";
import { HumanStory } from "@/components/story/HumanStory";
import { SearchExperience } from "@/components/story/SearchExperience";
import { WhoNeedsBlood } from "@/components/story/WhoNeedsBlood";
import { Hope } from "@/components/story/Hope";
import { MythsFacts } from "@/components/story/MythsFacts";
import { Connection } from "@/components/story/Connection";
import { Campaign } from "@/components/story/Campaign";
import { CampaignFormSection } from "@/components/story/CampaignFormSection";
import { FinalScene } from "@/components/story/FinalScene";

// The R3F canvas touches window/WebGL, so it must never render on the server.
const StoryCanvas = dynamic(() => import("@/components/three/StoryCanvas").then((m) => m.StoryCanvas), {
  ssr: false,
});

export default function Home() {
  const { scrollY, progress, activeSection } = useScrollProgress();

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="relative">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-crimson-500 focus:text-cream-50 focus:px-4 focus:py-2 focus:rounded-sm"
      >
        Skip to content
      </a>

      <StoryCanvas progress={progress} />

      <Nav scrollY={scrollY} onNavigate={scrollTo} />
      <ProgressIndicator activeSection={activeSection} progress={progress} onNavigate={scrollTo} />

      <main className="relative z-10">
        <Hero onNavigate={scrollTo} />
        <Question />
        <Reality />
        <HumanStory />
        <SearchExperience />
        <WhoNeedsBlood />
        <Hope />
        <MythsFacts />
        <Connection />
        <Campaign onNavigate={scrollTo} />
        <CampaignFormSection />
        <FinalScene />
      </main>
    </div>
  );
}
