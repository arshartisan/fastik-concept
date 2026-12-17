"use client";

import { useCallback, useRef, type CSSProperties, type ReactNode } from "react";
import { cx } from "@/utils/cx";
import { useViewProgress } from "./use-view-progress";
import "./scroll-lit-text.css";

export type ScrollLitTextPart =
  | string
  | { underline: string }
  | { node: ReactNode };

type Token =
  | { kind: "word"; text: string; underline?: boolean }
  | { kind: "node"; node: ReactNode };

function tokenize(parts: ScrollLitTextPart[]): Token[] {
  return parts.flatMap((part): Token[] => {
    if (typeof part === "string") return part.split(/\s+/).filter(Boolean).map((text) => ({ kind: "word", text }));
    if ("underline" in part) return [{ kind: "word", text: part.underline, underline: true }];
    return [{ kind: "node", node: part.node }];
  });
}

export interface ScrollLitTextProps {
  parts: ScrollLitTextPart[];
  className?: string;
}

/**
 * Paragraph whose words light up one after another as it scrolls through the
 * viewport (or the nearest scroll container). Inline glyphs and underlined words
 * light in sequence with the rest. Progress is written to a CSS variable, so
 * scrolling never re-renders React.
 */
export function ScrollLitText({ parts, className }: ScrollLitTextProps) {
  const tokens = tokenize(parts);
  const ref = useRef<HTMLParagraphElement>(null);
  const onProgress = useCallback((p: number) => {
    ref.current?.style.setProperty("--scroll-lit-text-p", p.toFixed(4));
  }, []);
  useViewProgress(ref, onProgress);

  return (
    <p ref={ref} className={cx("scroll-lit-text", className)} style={{ "--n": tokens.length } as CSSProperties}>
      {tokens.map((token, i) => (
        <span key={i}>
          <span className="scroll-lit-text__word" style={{ "--i": i } as CSSProperties}>
            {token.kind === "node" ? (
              token.node
            ) : token.underline ? (
              <span className="underline decoration-1 underline-offset-[0.18em]">{token.text}</span>
            ) : (
              token.text
            )}
          </span>
          {i < tokens.length - 1 && " "}
        </span>
      ))}
    </p>
  );
}
