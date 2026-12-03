import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import LatticeIndex from "@/components/visual/LatticeIndex";
import { storyIndex } from "@/data/stories";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Engineering builds and short case studies: PhyloDIVas, Degree & Direction, NextStopPhilly.",
};

export default function ProjectsPage() {
  return (
    <SiteShell current="work">
      <LatticeIndex
        items={storyIndex}
        rest={{ shape: "artifacts", fig: "Fig. 0", caption: "Artifacts" }}
        label="Selected work"
        stageClassName="stage--sub"
      >
        <p className="kick">
          <b>03</b>
          <span className="sep" aria-hidden="true" />
          Engineering builds
        </p>
        <h1 className="name">
          <span>Selected</span>
          <span>Work</span>
        </h1>
        <p className="line">
          Three builds, each with a short case study: <em>problem, architecture, tradeoff, outcome.</em>
        </p>
      </LatticeIndex>
      <p className="note">Earlier university and hackathon work. Work at the CDAO is not published here.</p>
    </SiteShell>
  );
}
