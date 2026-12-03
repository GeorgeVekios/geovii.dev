import Link from "next/link";

export type Section = "experience" | "focus" | "work" | "resume" | "contact";

const links: { href: string; label: string; key: Section }[] = [
  { href: "/experience", label: "Experience", key: "experience" },
  { href: "/focus", label: "Focus", key: "focus" },
  { href: "/projects", label: "Work", key: "work" },
  { href: "/resume", label: "Résumé", key: "resume" },
];

export function Wordmark() {
  return (
    <>
      geovii<i>.</i>dev
    </>
  );
}

export default function SiteHeader({ current }: { current?: Section }) {
  return (
    <header className="mast">
      <Link href="/" className="mast__mark" aria-label="geovii.dev — home">
        <Wordmark />
      </Link>
      <nav className="mast__nav" aria-label="Primary">
        {links.map((link) => (
          <Link key={link.key} href={link.href} aria-current={current === link.key ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
