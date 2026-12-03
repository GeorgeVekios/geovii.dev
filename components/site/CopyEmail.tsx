"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/data/site";

type Props = {
  children: ReactNode;
  className?: string;
  /** "link": copies on click, falls back to mailto. "button": an explicit Copy control. */
  variant?: "link" | "button";
};

/**
 * Copies the email address with quiet "Copied ✓" feedback.
 * Without JavaScript or clipboard access, the link variant behaves as a plain mailto.
 */
export default function CopyEmail({ children, className, variant = "link" }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const mailto = `mailto:${site.email}`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const canCopy = () => typeof navigator !== "undefined" && !!navigator.clipboard && window.isSecureContext;

  const feedback = (
    <span className="copy__status" aria-live="polite">
      {copied ? "Copied ✓" : ""}
    </span>
  );

  if (variant === "button") {
    return (
      <span className="copy">
        <button
          type="button"
          className={className}
          onClick={() => {
            if (!canCopy()) {
              window.location.href = mailto;
              return;
            }
            copy().catch(() => (window.location.href = mailto));
          }}
        >
          {copied ? "Copied ✓" : children}
        </button>
      </span>
    );
  }

  return (
    <span className="copy">
      <a
        href={mailto}
        className={className}
        title={`Copy ${site.email}`}
        onClick={(e) => {
          if (!canCopy()) return;
          e.preventDefault();
          copy().catch(() => (window.location.href = mailto));
        }}
      >
        {children}
      </a>
      {feedback}
    </span>
  );
}
