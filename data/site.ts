import type { IndexEntry } from "@/types";

export const site = {
  domain: "geovii.dev",
  name: "George Vekios",
  role: "Member of Technical Staff",
  org: "SIO",
  orgLong: "Super Intelligence Office",
  orgFormer: "formerly CDAO",
  department: "Department of War",
  description:
    "George Vekios — Member of Technical Staff at the Super Intelligence Office (SIO, formerly CDAO), building SI-native software at organizational scale for the Department of War.",
  email: "georgevekios@gmail.com",
  github: "https://github.com/GeorgeVekios",
  linkedin: "https://linkedin.com/in/george-vekios",
  personal: "https://georgevekios.com",
  personalLabel: "georgevekios.com",
  disclaimer:
    "Personal site · Views expressed are my own and are not endorsed by my employer.",
} as const;

/** The three senior site pillars that headline the landing page. */
export const pillars: IndexEntry[] = [
  {
    href: "/experience",
    n: "01",
    title: "Experience",
    description: "SIO (formerly CDAO), RSM US & background",
    meta: "2022–Now",
    shape: "trajectory",
    fig: "Fig. 1",
    caption: "Trajectory",
  },
  {
    href: "/focus",
    n: "02",
    title: "Focus",
    description: "How I build with agents & what’s next",
    meta: "Craft",
    shape: "boundary",
    fig: "Fig. 2",
    caption: "Boundary",
  },
  {
    href: "/projects",
    n: "03",
    title: "Selected Work",
    description: "Engineering builds & case studies",
    meta: "03",
    shape: "artifacts",
    fig: "Fig. 3",
    caption: "Artifacts",
  },
];

export const focusWorkflow = [
  {
    n: "01",
    title: "Building with agents",
    body: "I usually start by talking through the architecture. Once I have a picture of how the pieces fit together, I direct a team of coding agents to build and test them in parallel.",
  },
  {
    n: "02",
    title: "Different models, different taste",
    body: "Even when I know exactly how I want a screen to look, I like to give a few models the same brief and see what they come up with. Every so often one of them changes my mind.",
  },
  {
    n: "03",
    title: "The final pass",
    body: "After the agents finish testing, I still like to sit down and use the thing myself. Click through it, scroll around, try it on my phone. There’s a difference between something working exactly as specified and feeling right.",
  },
  {
    n: "04",
    title: "The beginnings of a home lab",
    body: "I can dictate an idea into my phone and have agents start building it on a Mac mini at home, with my laptop still in my bag. Eventually, I’d love to run a personal assistant on my own hardware, with a local model that knows my projects and how I work.",
  },
] as const;

export const skills = [
  { label: "Engineering", items: "TypeScript, React, Next.js, C# / ASP.NET Core, Python / Flask, REST APIs, SQL" },
  { label: "SI-native", items: "Agent workflows, evaluation loops, tool interfaces, Microsoft Copilot" },
  { label: "Platform", items: "AWS, Azure, Linux, GitHub Actions CI/CD, Microsoft 365, Power Platform, PowerShell" },
] as const;
