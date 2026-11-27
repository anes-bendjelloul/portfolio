import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";
import { SkillsExplorer } from "./SkillsExplorer";

export function SkillsGrid() {
  return (
    <div className="container-page pb-12 pt-12 lg:pb-16 lg:pt-20">
      <SectionHeading
        as="h1"
        title={
          <>
            Skills &amp; <span className="accent-serif">tools</span>
          </>
        }
        description="The languages, frameworks and tools I work with. Pick an area to explore."
        immediate
      />

      <Reveal immediate delay={0.12} className="mt-14">
        <SkillsExplorer categories={skillCategories} />
      </Reveal>
    </div>
  );
}
