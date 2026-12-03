export type ExternalLink = { label: string; href: string };

/** Every named form the 216-point lattice can take. */
export type LatticeShape =
  | "organization"
  | "trajectory"
  | "boundary"
  | "artifacts"
  | "phylodivas"
  | "degree-and-direction"
  | "nextstopphilly";

export type Experience = {
  company: string;
  team?: string;
  role: string;
  focus?: string;
  start: string;
  end: string;
  location?: string;
  bullets: string[];
};

export type Education = {
  school: string;
  degree: string;
  end: string;
  location: string;
  notes: string[];
};

export type Story = {
  slug: "phylodivas" | "degree-and-direction" | "nextstopphilly";
  title: string;
  year: string;
  category: string;
  /** Short descriptor used in index rows. */
  descriptor: string;
  /** Compact stack label used in index rows. */
  stackShort: string;
  summary: string;
  role: string;
  status: string;
  stack: string[];
  links: ExternalLink[];
  problem: string;
  architecture: string;
  tradeoff: string;
  outcome: string;
  figure: { shape: LatticeShape; caption: string };
};

/** One row of a ruled index that drives the lattice. */
export type IndexEntry = {
  href: string;
  n: string;
  title: string;
  description: string;
  meta: string;
  shape: LatticeShape;
  fig: string;
  caption: string;
};
