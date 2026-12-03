import { site } from "@/data/site";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="studio-footer"><span>© {new Date().getFullYear()} George Vekios</span><span className="footer-note">A little corner of the internet, built with intent.</span><div><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href={`mailto:${site.email}`}>Email <ArrowUpRight size={13} /></a></div></footer>;
}
