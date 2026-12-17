import type { AnchorHTMLAttributes } from "react";
import { RiArrowRightUpLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import "./glow-button.css";

export type GlowButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: "amber" | "black";
  size?: "medium" | "small";
  hideIcon?: boolean;
};

/** LENS Emerald Glow Button as a link, relit in Fastik amber. */
export function GlowButton({ tone = "amber", size = "medium", hideIcon, className, children, ...props }: GlowButtonProps) {
  return (
    <a
      {...props}
      data-tone={tone}
      className={cx(
        "glow-button group inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap",
        size === "small" ? "h-9 px-4 text-body-medium" : "h-11 px-5 text-body-medium",
        className,
      )}
    >
      {children}
      {hideIcon ? null : (
        <RiArrowRightUpLine aria-hidden className="size-5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
      )}
    </a>
  );
}
