import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import LivingLattice from "@/components/visual/LivingLattice";
import { focusPrinciples, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Focus",
  description: "How I build SI-native systems and agent workflows: three working principles.",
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
          <em>SI-native systems and agent workflows</em>, where deterministic software meets model-assisted judgment.
        </p>
        <LivingLattice className="stage__object" shape="boundary" fig="Fig. 2" caption="Boundary" />
      </div>

      <section className="ledger" aria-labelledby="principles">
        <div className="ledger__head">
          <h2 id="principles">Working principles</h2>
        </div>
        <ol className="ledger__rows">
          {focusPrinciples.map((p) => (
            <li className="ledger__row ledger__row--thesis" key={p.n}>
              <p className="ledger__n">{p.n}</p>
              <h3 className="ledger__title">{p.title}</h3>
              <p className="ledger__text">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="coda">
        Off the clock, an ongoing curiosity about physical SI and robotics. Personal writing and the archive live at{" "}
        <a href={site.personal} target="_blank" rel="noopener noreferrer" className="inline-link">
          {site.personalLabel} ↗
        </a>
      </p>
    </SiteShell>
  );
}
