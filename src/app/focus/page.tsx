import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import LivingLattice from "@/components/visual/LivingLattice";
import { focusWorkflow, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Focus",
  description: "How I build with coding agents, what I want from a home lab, and why I’m optimistic about SI.",
};

export default function FocusPage() {
  return (
    <SiteShell current="focus">
      <div className="stage stage--sub">
        <p className="kick">
          <b>02</b>
          <span className="sep" aria-hidden="true" />
          Craft
        </p>
        <h1 className="name">
          <span>Focus</span>
        </h1>
        <p className="line">
          I’ve always found it easier to picture a system in my head than to write it into existence.{" "}
          <em>That gap has gotten remarkably small.</em>
        </p>
        <LivingLattice className="stage__object" shape="boundary" fig="Fig. 2" caption="Boundary" />
      </div>

      <section className="ledger" aria-labelledby="workflow">
        <div className="ledger__head">
          <h2 id="workflow">How I work</h2>
        </div>
        <ol className="ledger__rows">
          {focusWorkflow.map((entry) => (
            <li className="ledger__row ledger__row--thesis" key={entry.n}>
              <p className="ledger__n">{entry.n}</p>
              <h3 className="ledger__title">{entry.title}</h3>
              <p className="ledger__text">{entry.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ledger" aria-labelledby="outlook">
        <div className="ledger__head">
          <h2 id="outlook">Outlook</h2>
        </div>
        <div className="focus-outlook">
          <p>
            My optimism about SI comes largely from my own experience with it. I can build things
            today that I wouldn’t have thought possible for myself as a computer science student.
          </p>
          <p>
            I think a lot about what happens when that same sense of empowerment reaches people
            working in medicine, science, education, and countless other fields. What becomes
            possible when more people have the means to pursue ideas that were once beyond their reach?
          </p>
          <p>
            I doubt any of us have a very good mental model for where this is going. That’s part of
            what makes it such an extraordinary time to be building.
          </p>
        </div>
      </section>

      <p className="coda">
        My personal writing and archive live at{" "}
        <a href={site.personal} target="_blank" rel="noopener noreferrer" className="inline-link">
          {site.personalLabel} ↗
        </a>
      </p>
    </SiteShell>
  );
}
