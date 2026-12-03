"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Braces, Network, Workflow } from "lucide-react";

const modes = [
  { label: "AI-native", icon: Braces, description: "Intelligence, built into the experience.", nodes: ["CONTEXT", "REASONING", "INTERFACE"] },
  { label: "Systems", icon: Network, description: "Complex problems. Connected systems.", nodes: ["SERVICES", "DATA", "APPLICATIONS"] },
  { label: "Automation", icon: Workflow, description: "Less friction between an idea and impact.", nodes: ["TRIGGER", "WORKFLOW", "DELIVERY"] },
];

export default function WelcomeHero() {
  const [active, setActive] = useState(0);
  const mode = modes[active];
  return (
    <section className="studio-hero">
      <div className="hero-topline"><span className="eyebrow">GEORGE VEKIOS / SOFTWARE ENGINEER</span><span className="eyebrow hero-edition">INDEPENDENT THINKING. CONNECTED SYSTEMS.</span></div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-intro"><span className="status-dot" /> Currently building at CDAO</p>
          <h1>Turning<br />complexity<br />into <span>possibility.</span></h1>
          <p className="hero-description">I’m George. I build AI-native software that connects intricate systems to intuitive experiences.</p>
          <div className="hero-actions"><Link href="#work" className="studio-button">Explore my work <ArrowDown size={17} /></Link><Link href="/about" className="text-link">A little about me <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="system-panel">
          <div className="system-caption"><span className="eyebrow">THE WAY I THINK</span><span className="eyebrow">0{active + 1} / 03</span></div>
          <div className={`system-art system-mode-${active}`} aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <svg className="system-lines" viewBox="0 0 400 360"><path d="M80 88L200 180L325 115M200 180L255 295M80 88L255 295L325 115Z" /></svg>
            <div className="system-core"><span>g<span className="core-star">*</span></span></div>
            <span className="system-node node-one"><i />{mode.nodes[0]}</span><span className="system-node node-two"><i />{mode.nodes[1]}</span><span className="system-node node-three"><i />{mode.nodes[2]}</span>
            <span className="art-coordinate">INPUT → IDEA → IMPACT</span>
          </div>
          <p className="system-description" aria-live="polite">{mode.description}</p>
          <div className="system-controls" aria-label="Explore engineering focus">{modes.map(({ label, icon: Icon }, i) => <button key={label} type="button" aria-pressed={active === i} onClick={() => setActive(i)}><Icon size={14} />{label}</button>)}</div>
        </div>
      </div>
      <div className="hero-bottom"><span className="eyebrow">BUILT WITH INTENT. ALWAYS EVOLVING.</span><a href="#work" className="eyebrow">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div>
    </section>
  );
}
