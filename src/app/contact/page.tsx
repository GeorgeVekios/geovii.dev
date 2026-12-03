import type { Metadata } from "next";
import CopyEmail from "@/components/site/CopyEmail";
import SiteShell from "@/components/site/SiteShell";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, LinkedIn, GitHub, and personal site for George Vekios.",
};

const strip = (url: string) => url.replace(/^https?:\/\//, "");

export default function ContactPage() {
  return (
    <SiteShell current="contact">
      <div className="stage stage--sub stage--bare">
        <p className="kick">
          <b>Contact</b>
          <span className="sep" aria-hidden="true" />
          Direct lines
        </p>
        <h1 className="name">
          <span>Say</span>
          <span>hello.</span>
        </h1>
      </div>

      <dl className="sheet">
        <div className="sheet__row">
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="sheet__value">
              {site.email}
            </a>
            <CopyEmail variant="button" className="sheet__action">
              Copy
            </CopyEmail>
          </dd>
        </div>
        <div className="sheet__row">
          <dt>LinkedIn</dt>
          <dd>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="sheet__value">
              {strip(site.linkedin)}
              <sup>↗</sup>
            </a>
          </dd>
        </div>
        <div className="sheet__row">
          <dt>GitHub</dt>
          <dd>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="sheet__value">
              {strip(site.github)}
              <sup>↗</sup>
            </a>
          </dd>
        </div>
        <div className="sheet__row">
          <dt>Personal</dt>
          <dd>
            <a href={site.personal} target="_blank" rel="noopener noreferrer" className="sheet__value">
              {site.personalLabel}
              <sup>↗</sup>
            </a>
          </dd>
        </div>
      </dl>
    </SiteShell>
  );
}
