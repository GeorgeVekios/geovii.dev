import type { IndexEntry, Story } from "@/types";

export const stories: Story[] = [
  {
    slug: "phylodivas",
    title: "PhyloDIVas",
    year: "2025",
    category: "Scientific software",
    descriptor: "Genome analysis",
    stackShort: "C# · AWS",
    summary:
      "A web platform for evolutionary gene and genome analysis, built on independent services and a repeatable deployment pipeline.",
    role: "Co-lead · backend & deployment",
    status: "Archived academic project",
    stack: ["C# / ASP.NET Core", "REST APIs", "AWS Lightsail", "Linux · Nginx", "GitHub Actions"],
    links: [],
    problem:
      "Researchers needed an interface for evolutionary analysis, and the team needed services it could operate.",
    architecture:
      "Independent C# REST APIs separated backend responsibilities. The team hosted them on AWS Lightsail with Linux, Nginx, systemd, and SSL.",
    tradeoff:
      "Separating the services added deployment complexity and let the team update analysis features independently.",
    outcome:
      "The team deployed the platform and used GitHub Actions to build, test, and deploy changes.",
    figure: { shape: "phylodivas", caption: "Helix" },
  },
  {
    slug: "degree-and-direction",
    title: "Degree & Direction",
    year: "2026",
    category: "Decision support",
    descriptor: "Decision support",
    stackShort: "React · TS",
    summary:
      "Program requirements, cost assumptions, and career context in one place, so the tradeoffs of a complicated choice are easier to see.",
    role: "Solo · SI-assisted build",
    status: "Live · independent project",
    stack: ["React", "TypeScript", "Research synthesis", "Information design"],
    links: [{ label: "Visit Degree & Direction", href: "https://degree-and-direction.georgevekios.chatgpt.site/#" }],
    problem:
      "Online degree information rarely arrives comparable: tuition per credit or per term, shifting transfer rules, wages mistaken for promises.",
    architecture:
      "A sourced program directory, saved shortlists, side-by-side comparison, and editable cost scenarios in a single React interface.",
    tradeoff:
      "Editable earnings assumptions instead of auto-loaded wage data, and occupational medians labeled apart from starting pay.",
    outcome:
      "Seven program records, comparison of up to three programs, browser-local shortlists, and a printable summary.",
    figure: { shape: "degree-and-direction", caption: "Decision" },
  },
  {
    slug: "nextstopphilly",
    title: "NextStopPhilly",
    year: "2025",
    category: "Local discovery",
    descriptor: "24-hour event map",
    stackShort: "Flask · Maps",
    summary:
      "A map-based way to find Philadelphia events and plan an itinerary, built in twenty-four hours at OwlHacks 2025.",
    role: "Team member · full-stack",
    status: "Hackathon prototype",
    stack: ["Python / Flask", "JavaScript", "SQL", "Google Maps API", "Google OAuth"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/nextstopphilly" },
      { label: "GitHub", href: "https://github.com/DenysByrchak/OwlHacks2025" },
    ],
    problem:
      "Finding events and deciding where to go are the same decision, yet they usually live in separate tools.",
    architecture:
      "Flask serves an interactive event map; Google OAuth handles sign-in and SQL backs calendar scheduling and itineraries.",
    tradeoff:
      "Twenty-four hours forced managed services for maps and identity, leaving the team's time for the discovery-to-plan flow.",
    outcome:
      "A working full-stack prototype from OwlHacks 2025, with a Devpost entry and public source repository.",
    figure: { shape: "nextstopphilly", caption: "City, 24h" },
  },
];

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug);
}

export const storyIndex: IndexEntry[] = stories.map((story, i) => ({
  href: `/projects/${story.slug}`,
  n: String(i + 1).padStart(2, "0"),
  title: story.title,
  description: story.descriptor,
  meta: story.stackShort,
  shape: story.figure.shape,
  fig: `Fig. ${i + 1}`,
  caption: story.figure.caption,
}));
