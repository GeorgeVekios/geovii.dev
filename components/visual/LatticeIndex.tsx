"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { IndexEntry, LatticeShape } from "@/types";
import LivingLattice from "./LivingLattice";

type Rest = { shape: LatticeShape; fig: string; caption: string };

type Props = {
  /** Left-hand stage content: kicker, h1, line (grid areas kick / name / line). */
  children: ReactNode;
  items: IndexEntry[];
  rest: Rest;
  label: string;
  autoCycle?: boolean;
  stageClassName?: string;
};

const STEP_MS = 3600;
const FIRST_STEP_MS = 2200;
const RETURN_MS = 1400;
const RESUME_AFTER_TAP_MS = 9000;

/**
 * A stage (identity + lattice figure) above a ruled index.
 * Mouse hover or keyboard focus on a row morphs the figure; a click or tap navigates.
 * Tapping the figure itself steps through every form. When idle, it cycles on its own,
 * the active row's amber rule doubling as the progress indicator.
 */
export default function LatticeIndex({ children, items, rest, label, autoCycle = true, stageClassName }: Props) {
  const [active, setActive] = useState(0); // 0 = rest, 1..n = items
  const [auto, setAuto] = useState(false);
  const interval = useRef<number | undefined>(undefined);
  const timeout = useRef<number | undefined>(undefined);
  const reduced = useRef(true);
  const forms = items.length + 1;

  const stopAuto = useCallback(() => {
    window.clearInterval(interval.current);
    window.clearTimeout(timeout.current);
    setAuto(false);
  }, []);

  const startAuto = useCallback(() => {
    if (!autoCycle || reduced.current) return;
    window.clearInterval(interval.current);
    setAuto(true);
    interval.current = window.setInterval(() => setActive((a) => (a + 1) % forms), STEP_MS);
  }, [autoCycle, forms]);

  const scheduleReturn = useCallback(
    (ms: number, toRest: boolean) => {
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => {
        if (toRest) setActive(0);
        startAuto();
      }, ms);
    },
    [startAuto],
  );

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (autoCycle && !reduced.current) {
      timeout.current = window.setTimeout(() => {
        setActive((a) => (a + 1) % forms);
        startAuto();
      }, FIRST_STEP_MS);
    }
    return () => {
      window.clearInterval(interval.current);
      window.clearTimeout(timeout.current);
    };
  }, [autoCycle, forms, startAuto]);

  const focusRow = (i: number) => {
    stopAuto();
    setActive(i);
  };

  const advance = () => {
    stopAuto();
    setActive((a) => (a + 1) % forms);
    scheduleReturn(RESUME_AFTER_TAP_MS, false);
  };

  const current = active === 0 ? rest : items[active - 1];
  const next = active + 1 < forms ? items[active] : rest;

  return (
    <>
      <div className={["stage", stageClassName].filter(Boolean).join(" ")}>
        {children}
        <LivingLattice
          className="stage__object"
          shape={current.shape}
          fig={current.fig}
          caption={current.caption}
          onActivate={advance}
          activateLabel={`Showing ${current.caption}. Show ${next.caption} next.`}
        />
      </div>

      <ol
        className={["index", auto ? "is-auto" : ""].filter(Boolean).join(" ")}
        aria-label={label}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") scheduleReturn(RETURN_MS, true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) scheduleReturn(RETURN_MS, true);
        }}
      >
        {items.map((item, idx) => {
          const i = idx + 1;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={active === i ? "is-on" : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") focusRow(i);
                }}
                onFocus={() => focusRow(i)}
              >
                <span className="index__n">{item.n}</span>
                <span className="index__t">{item.title}</span>
                <span className="index__d">{item.description}</span>
                <span className="index__s">{item.meta}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
