import type { Metadata } from "next";
import PrintButton from "@/components/site/PrintButton";
import SiteShell from "@/components/site/SiteShell";
import { education, experience } from "@/data/experience";
import { site, skills } from "@/data/site";
import { stories } from "@/data/stories";

export const metadata: Metadata = {
  title: "Résumé",
  description: "One-page résumé for George Vekios, Member of Technical Staff at the SIO (formerly CDAO).",
};

const strip = (url: string) => url.replace(/^https?:\/\//, "");

export default function ResumePage() {
  return (
    <SiteShell current="resume">
      <div className="resume-bar">
        <p>
          <b>Résumé</b>
          <span className="sep" aria-hidden="true" />
          One page · US Letter
        </p>
        <PrintButton className="btn" />
      </div>

      <article className="resume" aria-label="Résumé">
        <header className="resume__head">
          <h1>{site.name}</h1>
          <p className="resume__role">
            {site.role} · {site.orgLong} ({site.org}, {site.orgFormer}), {site.department}
          </p>
          <p className="resume__contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.linkedin}>{strip(site.linkedin)}</a>
            <a href={site.github}>{strip(site.github)}</a>
            <a href={`https://${site.domain}`}>{site.domain}</a>
          </p>
        </header>

        <section className="resume__section">
          <h2>Experience</h2>
          {experience.map((job) => (
            <div className="resume__row" key={`${job.company}-${job.start}`}>
              <p className="resume__date">
                {job.start} – {job.end}
              </p>
              <div>
                <h3>
                  {job.company}
                  <span>
                    {" "}
                    — {job.role}
                    {job.team ? ` · ${job.team}` : job.focus ? ` · ${job.focus}` : ""}
                  </span>
                </h3>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section className="resume__section">
          <h2>Education</h2>
          <div className="resume__row">
            <p className="resume__date">{education.end}</p>
            <div>
              <h3>
                {education.degree}
                <span>
                  {" "}
                  — {education.school}, {education.location}
                </span>
              </h3>
              <p className="resume__note">{education.notes.join(" · ")}</p>
            </div>
          </div>
        </section>

        <section className="resume__section">
          <h2>Selected projects</h2>
          {stories.map((story) => (
            <div className="resume__row" key={story.slug}>
              <p className="resume__date">{story.year}</p>
              <div>
                <h3>
                  {story.title}
                  <span> — {story.category} · {story.stack.join(", ")}</span>
                </h3>
                <p className="resume__note">{story.summary}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="resume__section">
          <h2>Skills</h2>
          {skills.map((group) => (
            <div className="resume__row" key={group.label}>
              <p className="resume__date">{group.label}</p>
              <p className="resume__note">{group.items}</p>
            </div>
          ))}
        </section>
      </article>
    </SiteShell>
  );
}
