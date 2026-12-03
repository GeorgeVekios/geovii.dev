import WelcomeHero from "@/components/home/WelcomeHero";
import ProjectsGrid from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return <div className="home-studio">
    <WelcomeHero />
    <section id="work" className="work-section">
      <div className="studio-section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Ideas, put to work<span>.</span></h2></div><Link href="/projects" className="text-link">All projects <span className="project-count">{String(projects.length).padStart(2, "0")}</span><ArrowUpRight size={16} /></Link></div>
      <ProjectsGrid items={projects.slice(0, 2)} />
    </section>
    <section className="now-section"><p className="eyebrow">02 / IN THE MAKING</p><div><h2>Big systems.<br />Human-sized experiences.</h2><p>From cloud infrastructure to the interface in front of you, I care about how the pieces fit together. Today, that means building AI-first capabilities as a Member of Technical Staff at CDAO.</p><Link href="/experience" className="text-link">Follow the journey <ArrowUpRight size={16} /></Link></div><div className="focus-note"><span className="eyebrow">MY THROUGHLINE</span><p>Understand the problem.<br />Connect the pieces.<br /><span>Build something useful.</span></p><span className="eyebrow">SOFTWARE / SYSTEMS / CURIOSITY</span></div></section>
    <section className="contact-strip"><div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s make it happen<span>↗</span></h2></div><a className="studio-button" href={`mailto:${site.email}`}>Say hello <ArrowUpRight size={17} /></a></section>
  </div>;
}
