import type { ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import SiteHeader, { type Section } from "./SiteHeader";

export default function SiteShell({ current, children }: { current?: Section; children: ReactNode }) {
  return (
    <div className="frame frame--sub">
      <SiteHeader current={current} />
      <main id="main" className="sub">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
