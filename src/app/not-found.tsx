import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="stage stage--sub stage--bare">
        <p className="kick">
          <b>404</b>
          <span className="sep" aria-hidden="true" />
          Not found
        </p>
        <h1 className="name">
          <span>Off the</span>
          <span>index.</span>
        </h1>
        <p className="line">
          This page doesn’t exist. <Link href="/" className="inline-link">Return to geovii.dev →</Link>
        </p>
      </div>
    </SiteShell>
  );
}
