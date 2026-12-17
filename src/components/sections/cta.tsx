import type { ReactNode } from "react";
import { ButtonLink } from "@/components/base/buttons/button";
import { GlowButton } from "@/components/focaldive/glow-button/glow-button";
import { cx } from "@/utils/cx";

const quiet = {
  outline: "border-border-button-hover bg-transparent shadow-none",
  onAmber: "border-ink-black/35 bg-transparent text-ink-black shadow-none hover:border-ink-black hover:bg-ink-black/5 active:bg-ink-black/10",
} as const;

/** Main actions glow; the second choice beside them is a plain BoardUI outline. */
export function Cta({ href, tone = "amber", arrow = false, className, children }: {
  href: string;
  tone?: "amber" | "black" | keyof typeof quiet;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (tone === "amber" || tone === "black")
    return <GlowButton href={href} tone={tone} hideIcon={!arrow} className={className}>{children}</GlowButton>;
  return (
    <ButtonLink href={href} variant="secondary" className={cx("h-11 rounded-full px-4 text-body-medium transition-colors duration-200", quiet[tone], className)}>
      {children}
    </ButtonLink>
  );
}
