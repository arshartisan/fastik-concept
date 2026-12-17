"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RiArrowDownSLine, RiArrowRightUpLine, RiPhoneLine } from "@remixicon/react";
import { GlowButton } from "@/components/focaldive/glow-button/glow-button";
import { LINKS, PAGES, SOLUTION_GROUPS } from "@/lib/site";
import { cx } from "@/utils/cx";

const ring = "outline-none focus-visible:ring-2 focus-visible:ring-ink-amber focus-visible:ring-inset";
const gutter = "px-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)]";
const item = `relative flex h-16 cursor-pointer items-center gap-1 px-3.5 text-body-medium transition-colors duration-200 xl:px-4 ${ring}`;

/** Amber rule under the open menu or the section being read. */
const Rule = ({ on }: { on: boolean }) => (
  <span aria-hidden className={cx("absolute inset-x-3.5 -bottom-px h-0.5 origin-left bg-ink-amber transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none xl:inset-x-4", on ? "scale-x-100" : "scale-x-0")} />
);

const expand = (open: boolean) =>
  cx(
    "absolute inset-x-0 top-full grid bg-background-full transition-[grid-template-rows,visibility] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
    open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
  );

/**
 * Full-width press-black bar, after Beehiiv's navbar (navbar.design). Solutions
 * opens a panel across the page: ruled columns of links beside an amber feature.
 * Both menus are disclosures: click toggles, a mouse can hover, Escape closes.
 */
export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(undefined);
  const [open, setOpen] = useState<"solutions" | "mobile" | null>(null);
  const [section, setSection] = useState("");

  const close = () => {
    window.clearTimeout(timer.current);
    setOpen(null);
  };
  // A short wait, so the pointer can cut a corner without losing the menu.
  const hover = (next: "solutions" | null) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), next ? 60 : 180);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      (open === "mobile" ? burger : trigger).current?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  // Whichever linked section crosses the middle of the screen is the current one.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setSection((s) => (e.isIntersecting ? `#${e.target.id}` : s === `#${e.target.id}` ? "" : s))),
      { rootMargin: "-49% 0px -50% 0px" },
    );
    [LINKS.solutions, ...PAGES.map((p) => p.href)].forEach((h) => {
      const el = document.querySelector(h);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const solutionsOpen = open === "solutions";
  const mobileOpen = open === "mobile";

  return (
    <header
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
      className="dark sticky top-0 z-40 text-text-primary"
    >
      {/* Dims the page while a menu is open */}
      <div aria-hidden className={cx("pointer-events-none fixed inset-0 -z-10 bg-ink-black/60 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />

      <div className={cx("relative z-10 flex h-16 items-center border-b border-separator-border bg-background-full", gutter)}>
        <a href="#top" onClick={close} aria-label="Fastik, back to top" className={cx("me-6 shrink-0 rounded-sm xl:me-10", ring)}>
          <Image src="/images/logo-fastik-light.png" alt="" width={245} height={62} priority className="h-8 w-auto" />
        </a>

        <nav aria-label="Primary" className="hidden lg:flex">
          <button
            ref={trigger}
            type="button"
            aria-expanded={solutionsOpen}
            aria-controls="menu-solutions"
            onPointerEnter={(e) => e.pointerType === "mouse" && hover("solutions")}
            onPointerLeave={(e) => e.pointerType === "mouse" && hover(null)}
            onClick={() => {
              window.clearTimeout(timer.current);
              setOpen(solutionsOpen ? null : "solutions");
            }}
            className={cx(item, solutionsOpen || section === LINKS.solutions ? "text-text-primary" : "text-text-secondary hover:text-text-primary")}
          >
            Solutions
            <RiArrowDownSLine aria-hidden className={cx("size-4 transition-transform duration-300", solutionsOpen && "rotate-180")} />
            <Rule on={solutionsOpen || (!open && section === LINKS.solutions)} />
          </button>
          {PAGES.map((p) => {
            const current = section === p.href;
            return (
              <a key={p.href} href={p.href} aria-current={current ? "location" : undefined} className={cx(item, current ? "text-text-primary" : "text-text-secondary hover:text-text-primary")}>
                {p.label}
                <Rule on={current && !open} />
              </a>
            );
          })}
        </nav>

        <div className="ms-auto flex items-center gap-2 sm:gap-5">
          <a href="tel:+18887975588" className={cx("hidden items-center gap-2 rounded-sm text-body-medium text-text-secondary transition-colors hover:text-text-primary xl:flex", ring)}>
            <RiPhoneLine aria-hidden className="size-4 text-ink-amber" />
            1-888-797-5588
          </a>
          <GlowButton href={LINKS.contact} size="small" hideIcon onClick={close}>Request a quote</GlowButton>
          <button
            ref={burger}
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            onClick={() => setOpen(mobileOpen ? null : "mobile")}
            className={cx("relative -me-2.5 size-11 cursor-pointer rounded-sm lg:hidden", ring)}
          >
            <span aria-hidden className={cx("absolute inset-x-2.5 top-1/2 h-0.5 bg-text-primary transition-transform duration-300", mobileOpen ? "rotate-45" : "-translate-y-1")} />
            <span aria-hidden className={cx("absolute inset-x-2.5 top-1/2 h-0.5 bg-text-primary transition-transform duration-300", mobileOpen ? "-rotate-45" : "translate-y-1")} />
          </button>
        </div>
      </div>

      {/* Solutions, across the page */}
      <div
        id="menu-solutions"
        inert={!solutionsOpen}
        onPointerEnter={(e) => e.pointerType === "mouse" && hover("solutions")}
        onPointerLeave={(e) => e.pointerType === "mouse" && hover(null)}
        className={cx(expand(solutionsOpen), "max-lg:hidden")}
      >
        <div className="max-h-[calc(100svh-4rem)] overflow-hidden">
          <div className="grid grid-cols-[minmax(0,3fr)_minmax(18rem,1fr)] border-b border-separator-border">
            <div className="grid grid-cols-3 ps-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)]">
              {SOLUTION_GROUPS.map((g) => (
                <div key={g.title} className="border-separator-border py-8 pe-8 not-first:border-s not-first:ps-8">
                  <div className="relative h-36 overflow-hidden rounded-xl">
                    <Image src={`/images/${g.img}.webp`} alt="" fill sizes="24vw" className="object-cover" />
                  </div>
                  <p className="mt-5 text-headline-medium text-text-primary">{g.title}</p>
                  <ul className="mt-3">
                    {g.items.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} onClick={close} className={cx("group flex items-center justify-between rounded-sm py-1.5 text-body-medium text-text-secondary transition-colors hover:text-text-primary", ring)}>
                          {l.label}
                          <RiArrowRightUpLine aria-hidden className="size-4 -translate-x-1 text-ink-amber opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-between gap-8 bg-ink-amber p-8 pe-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)] text-ink-black">
              <p className="text-subsection">Talk to a Fastik packaging engineer. Get samples.</p>
              <GlowButton href={LINKS.contact} tone="black" onClick={close} className="self-start">Request samples</GlowButton>
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets: ruled rows */}
      <div id="menu-mobile" inert={!mobileOpen} className={cx(expand(mobileOpen), "lg:hidden")}>
        <div className="overflow-hidden">
          <nav aria-label="Primary" data-lenis-prevent className={cx("max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-separator-border pt-2 pb-8", gutter)}>
            <ul>
              {[{ label: "Solutions", href: LINKS.solutions }, ...PAGES].map((p) => (
                <li key={p.href} className="border-b border-separator-border">
                  <a href={p.href} onClick={close} className={cx("flex items-center justify-between py-4 text-subsection", section === p.href && "text-ink-amber", ring)}>
                    {p.label}
                    <RiArrowRightUpLine aria-hidden className="size-5 text-ink-amber" />
                  </a>
                </li>
              ))}
            </ul>
            <a href="tel:+18887975588" className={cx("mt-6 inline-flex items-center gap-2 rounded-sm text-headline-medium", ring)}>
              <RiPhoneLine aria-hidden className="size-5 text-ink-amber" />
              1-888-797-5588
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
