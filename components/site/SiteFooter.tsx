import Link from "next/link";
import { site } from "@/data/site";
import CopyEmail from "./CopyEmail";

export default function SiteFooter() {
  return (
    <footer className="colophon colophon--site">
      <div className="colophon__meta">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <small>{site.disclaimer}</small>
      </div>
      <nav className="reach" aria-label="Contact">
        <CopyEmail className="is-primary">
          Email<sup>↗</sup>
        </CopyEmail>
        <Link href="/contact">Contact</Link>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn<sup>↗</sup>
        </a>
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub<sup>↗</sup>
        </a>
      </nav>
    </footer>
  );
}
