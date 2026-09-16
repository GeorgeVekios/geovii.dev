import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import FadeIn from "@/components/ui/FadeIn";
import { MotionButton } from "@/components/ui/MotionButton";

export default function WelcomeHero() {
  return (
    <section className="min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center relative">
      <FadeIn mode="mount" className="w-full">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
            <span className="block">
              Hey, I&apos;m <span className="text-accent">{site.name.split(" ")[0]}</span>.
            </span>
            <span className="mt-2 block text-3xl sm:text-4xl font-medium text-muted">
              AI-first developer solving intricate problems at organizational scale.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl mx-auto">
            I build AI-native software for complex, high-impact challenges.
            Currently serving as a <span className="text-foreground font-medium">Member of Technical Staff</span> within CDAO at the Department of War.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MotionButton href="/projects" variant="accent">View my work</MotionButton>
            <MotionButton href="/about">About me</MotionButton>
          </div>

          <a
            href="#next"
            aria-label="Scroll to content"
            className="mt-14 inline-flex items-center justify-center h-10 w-10 rounded-full
                     border border-border hover:border-accent/50 hover:text-accent transition-colors"
          >
            <ArrowDown className="h-5 w-5" />
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
