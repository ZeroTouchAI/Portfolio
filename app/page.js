import Hero from "@/components/Hero";
import WhoIAm from "@/components/WhoIAm";
import TechnicalSkills from "@/components/TechnicalSkills";
import Certifications from "@/components/Certifications";
import SelectedWork from "@/components/SelectedWork";

export default function Home() {
  return (
    <main>
      <Hero
        firstName="Jeremy"
        role="AI automation, web design and full stack development."
        skills={["n8n", "Make", "Zapier", "Claude Code", "Linux"]}
        building={[
          {
            name: "Zero Touch AI",
            note: "AI automation",
            href: "https://zerotouchai.com",
          },
          { name: "Rapid Rank Agency", note: "Founder" },
        ]}
        githubUrl="https://github.com/ZeroTouchAI"
        openToWork
      />

      <WhoIAm />
      <TechnicalSkills />
      <Certifications />
      <SelectedWork />
    </main>
  );
}
