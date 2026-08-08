import { Section } from "@/components/ui/Section";
import { CampaignForm } from "@/components/ui/CampaignForm";

export function CampaignFormSection() {
  return (
    <Section id="form" ariaLabel="Join the campaign form" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="relative z-10 max-w-2xl mx-auto">
        <CampaignForm />
      </div>
    </Section>
  );
}
