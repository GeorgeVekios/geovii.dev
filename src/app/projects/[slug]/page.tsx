import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import LivingLattice from "@/components/visual/LivingLattice";
import { getStory, stories } from "@/data/stories";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const story = getStory((await params).slug);
  if (!story) return {};
  return { title: story.title, description: story.summary };
}

export default async function StoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const index = stories.indexOf(story);
  const n = String(index + 1).padStart(2, "0");
  const next = stories[(index + 1) % stories.length];
  const nextN = String(stories.indexOf(next) + 1).padStart(2, "0");

  const cells = [
    { label: "Problem", body: story.problem },
    { label: "Architecture", body: story.architecture },
    { label: "Key tradeoff", body: story.tradeoff },
    { label: "Outcome", body: story.outcome },
  ];

  return (
    <SiteShell current="work">
      <div className="stage stage--sub stage--story">
        <p className="kick">
          <b>{n}</b>
          <span className="sep" aria-hidden="true" />
          {story.year} · {story.category}
        </p>
        <h1 className="name">
          <span>{story.title}</span>
        </h1>
        <p className="line">{story.summary}</p>
        <LivingLattice
          className="stage__object"
          shape={story.figure.shape}
          fig={`Fig. ${index + 1}`}
          caption={story.figure.caption}
        />
      </div>

      <dl className="spec">
        <div>
          <dt>Role</dt>
          <dd>{story.role}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{story.status}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd className="spec__stack">
            {story.stack.map((item) => (
              <span key={item} className="spec__item">
                {item}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt>Links</dt>
          <dd>
            {story.links.length ? (
              story.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <sup>↗</sup>
                </a>
              ))
            ) : (
              <span className="spec__muted">Not deployed · runs locally</span>
            )}
          </dd>
        </div>
      </dl>

      <section className="grid4" aria-label="Case study">
        {cells.map((cell, i) => (
          <article key={cell.label} className="grid4__cell">
            <h2>
              <span>{String.fromCharCode(65 + i)}</span>
              {cell.label}
            </h2>
            <p>{cell.body}</p>
          </article>
        ))}
      </section>

      <nav className="next" aria-label="More work">
        <Link href="/projects" className="next__back">
          ← All work
        </Link>
        <Link href={`/projects/${next.slug}`} className="next__link">
          <span className="next__label">Next</span>
          <span className="next__n">{nextN}</span>
          <span className="next__t">{next.title}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </SiteShell>
  );
}
