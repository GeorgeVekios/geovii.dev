import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import ProjectArtwork from "./ProjectArtwork";

export default function ProjectCard({ project }: { project: Project }) {
  return <li className="project-card">
    {project.image ? <div className="relative h-64"><Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" /></div> : <ProjectArtwork slug={project.slug} />}
    <div className="project-content">
      <div className="project-title-row"><h3>{project.title}</h3><ArrowUpRight size={22} aria-hidden="true" /></div>
      <p className="project-summary">{project.summary}</p>
      <div className="project-stack">{project.stack.slice(0, 4).map(item => <span key={item}>{item}</span>)}</div>
      <details className="project-details"><summary>Behind the build <span>+</span></summary><ul>{project.bullets.map(b => <li key={b}>{b}</li>)}</ul><p className="text-xs text-muted mt-4">Full stack: {project.stack.join(" · ")}</p></details>
      <div className="project-links">{project.links?.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label === "Live" ? "Visit project" : link.label}<ArrowUpRight size={14} /></a>)}</div>
    </div>
  </li>;
}
