import Link from "next/link";
import CopyEmail from "@/components/site/CopyEmail";
import { Wordmark } from "@/components/site/SiteHeader";
import LatticeIndex from "@/components/visual/LatticeIndex";
import { pillars, site } from "@/data/site";

export default function Home() {
  return (
    <div className="frame frame--home">
      <header className="mast">
        <span className="mast__mark">
          <Wordmark />
        </span>
        <a href={site.personal} target="_blank" rel="noopener noreferrer">
          {site.personalLabel} ↗
        </a>
      </header>

      <main id="main" className="home">
        <LatticeIndex
          items={pillars}
          rest={{ shape: "organization", fig: "Fig. 0", caption: "Organization" }}
          label="Site index"
        >
          <p className="kick">
            <b>{site.role}</b>
            <span className="sep" aria-hidden="true" />
            <b>{site.org}</b>
          </p>
          <h1 className="name">
            <span>George</span>
            <span>Vekios</span>
          </h1>
          <p className="line">
            Building <em>SI-native software</em> at organizational scale for the Department of War.
          </p>
        </LatticeIndex>

        <footer className="colophon">
          <div className="colophon__meta">
            <Link href="/experience">Prev. RSM US &nbsp;·&nbsp; Temple ’25</Link>
            <small>{site.disclaimer}</small>
          </div>
          <nav className="reach" aria-label="Contact">
            <CopyEmail className="is-primary">
              Email<sup>↗</sup>
            </CopyEmail>
            <Link href="/resume">Résumé</Link>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<sup>↗</sup>
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub<sup>↗</sup>
            </a>
          </nav>
        </footer>
      </main>
    </div>
  );
}
