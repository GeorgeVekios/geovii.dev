import { AboutContent } from "@/types";
import FadeIn from "@/components/ui/FadeIn";

export default function AboutHeader({ data }: { data: AboutContent }) {
  const { intro } = data;

  return (
    <FadeIn mode="mount">
      <div className="max-w-3xl mx-auto text-center">
        {intro.map((p, i) => (
          <FadeIn key={p} delay={0.08 * (i + 1)}>
            <p className="mt-5 text-base sm:text-lg text-muted">{p}</p>
          </FadeIn>
        ))}
      </div>
    </FadeIn>
  );
}
