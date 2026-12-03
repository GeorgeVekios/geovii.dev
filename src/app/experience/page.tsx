import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import LivingLattice from "@/components/visual/LivingLattice";
import { education, experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Career record: SIO (formerly CDAO), RSM US, and earlier technology roles, with education.",
};

export default function ExperiencePage() {
  return (
    <SiteShell current="experience">
      <div className="stage stage--sub">
        <p className="kick">
          <b>01</b>
          <span className="sep" aria-hidden="true" />
          Career record
        </p>
        <h1 className="name">
          <span>Experience</span>
        </h1>
        <p className="line">
          From Microsoft 365 consulting at RSM US to <em>SI-native engineering</em> at the SIO (formerly CDAO).
        </p>
        <LivingLattice className="stage__object" shape="trajectory" fig="Fig. 1" caption="Trajectory" />
      </div>

      <section className="ledger" aria-labelledby="roles">
        <div className="ledger__head">
          <h2 id="roles">Roles</h2>
          <Link href="/resume" className="ledger__aux">
            Printable résumé →
          </Link>
        </div>
        <ol className="ledger__rows">
          {experience.map((job) => (
            <li className="ledger__row" key={`${job.company}-${job.start}`}>
              <p className="ledger__date">
                {job.start} – {job.end}
              </p>
              <div className="ledger__body">
                <h3 className="ledger__title">{job.company}</h3>
                <p className="ledger__role">
                  <b>{job.role}</b>
                  {job.team || job.focus ? <span> · {job.team ?? job.focus}</span> : null}
                </p>
                <ul className="ledger__list">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ledger" aria-labelledby="education">
        <div className="ledger__head">
          <h2 id="education">Education</h2>
        </div>
        <ol className="ledger__rows">
          <li className="ledger__row">
            <p className="ledger__date">{education.end}</p>
            <div className="ledger__body">
              <h3 className="ledger__title">{education.degree}</h3>
              <p className="ledger__role">
                <b>{education.school}</b>
                <span> · {education.location}</span>
              </p>
              <p className="ledger__note">{education.notes.join(" · ")}</p>
            </div>
          </li>
        </ol>
      </section>
    </SiteShell>
  );
}
