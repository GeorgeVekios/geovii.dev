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
    description: "SI-native systems & agent workflows",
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

export const focusPrinciples = [
  {
    n: "01",
    title: "Deterministic core, model-assisted edges",
    body: "Keep state, auth, contracts, and operations predictable; apply models where synthesis and ambiguity actually live.",
  },
  {
    n: "02",
    title: "Model-portable agent workflows",
    body: "Design evaluation loops, tool interfaces, and orchestration that survive underlying model and provider changes.",
  },
  {
    n: "03",
    title: "Operable software over demos",
    body: "Clear service boundaries, automated deployment pipelines, and decision interfaces that expose assumptions honestly.",
  },
] as const;

export const skills = [
  { label: "Engineering", items: "TypeScript, React, Next.js, C# / ASP.NET Core, Python / Flask, REST APIs, SQL" },
  { label: "SI-native", items: "Agent workflows, evaluation loops, tool interfaces, Microsoft Copilot" },
  { label: "Platform", items: "AWS, Azure, Linux, GitHub Actions CI/CD, Microsoft 365, Power Platform, PowerShell" },
] as const;
