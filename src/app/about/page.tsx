import Section from "@/components/layout/Section";
import Highlights from "@/components/home/Highlights";
import AboutHeader from "@/components/about/AboutHeader";
import EducationCard from "@/components/about/EducationCard";
import SkillsGrid from "@/components/about/SkillsGrid";
import { site } from "@/data/site";
import { about } from "@/data/about";
import { MotionButton } from "@/components/ui/MotionButton";
import FadeIn from "@/components/ui/FadeIn";

export default function AboutPage() {
  return (
    <Section title="About">
      {/* centered intro */}
      <AboutHeader data={about} />

      {/* full-width education card above grid */}
      {about.education && <EducationCard items={about.education} />}

      {/* two card grid */}
      <SkillsGrid strengths={about.strengths} learning={about.learning} />

      {/* highlights centered */}
      <FadeIn delay={0.90}>
        <div className="mt-8 flex justify-center">
          <Highlights items={site.highlights} />
        </div>
      </FadeIn>

      {/* contact centered */}
      <FadeIn delay={0.95}>
      <div className="mt-8 flex justify-center">
        <MotionButton
          href={`mailto:${site.email}?subject=Resume%20inquiry`}
          target="_blank"
        >
          Contact for résumé
        </MotionButton>
      </div>
      </FadeIn>
    </Section>
  );
}
