import Image from "next/image";
import { RiArrowUpLine } from "@remixicon/react";
import { LINKS, PAGES, SOLUTION_GROUPS } from "@/lib/site";
import { Cta } from "./cta";
import { SpotlightWordmark } from "./spotlight-wordmark";

const linkClass = "rounded-sm text-headline-regular text-text-secondary transition-colors hover:text-ink-amber outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring";
const headClass = "text-headline-medium text-text-primary";
const cell = "border-separator-border px-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)] py-10 lg:px-10 lg:py-14";

/**
 * Layout after Baseten's footer (footer.design): a hairline grid running to both
 * page edges, a thin strip, then the name at full width with the small print below.
 */
export function Footer() {
  return (
    <footer className="dark overflow-hidden bg-background-full">
      <div className="grid border-t border-separator-border md:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div className={`${cell} flex flex-col items-start justify-between gap-10 max-lg:border-b md:max-lg:col-span-2 lg:ps-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)]!`}>
          <div>
            <Image src="/images/logo-fastik-light.png" alt="Fastik" width={245} height={62} className="h-10 w-auto" />
            <p className="mt-6 max-w-[38ch] text-headline-regular text-text-secondary">
              A North American packaging innovation company specializing in flexible and sustainable packaging solutions for food brands.
            </p>
          </div>
          <Cta href={LINKS.contact} arrow>Request a quote</Cta>
        </div>
        <nav aria-label="Solutions" className={`${cell} max-md:border-b lg:border-s`}>
          <h2 className={headClass}>Solutions</h2>
          <ul className="mt-5 flex flex-col items-start gap-2.5">
            {SOLUTION_GROUPS.flatMap((s) => s.items.slice(0, 2)).map((l) => (
              <li key={l.label}><a href={l.href} className={linkClass}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company" className={`${cell} max-md:border-b md:border-s`}>
          <h2 className={headClass}>Company</h2>
          <ul className="mt-5 flex flex-col items-start gap-2.5">
            {PAGES.map((l) => (
              <li key={l.label}><a href={l.href} className={linkClass}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className={`${cell} md:max-lg:col-span-2 md:max-lg:border-t lg:border-s`}>
          <h2 className={headClass}>Contact</h2>
          <ul className="mt-5 flex flex-col items-start gap-2.5">
            <li><a href="mailto:inquiries@fastik.com" className={linkClass}>inquiries@fastik.com</a></li>
            <li><a href="tel:+18887975588" className={linkClass}>1-888-797-5588 (toll free)</a></li>
            <li><a href="tel:+16048826853" className={linkClass}>604-882-6853 (main)</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-y border-separator-border px-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)] py-4 text-body-regular text-text-secondary">
        <p>Vancouver, Phoenix, Charlotte</p>
        <a href="#top" className="group inline-flex items-center gap-1.5 rounded-sm text-body-medium text-text-primary outline-none hover:text-ink-amber focus-visible:ring-2 focus-visible:ring-border-focus-ring">
          Back to top
          <RiArrowUpLine aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <div className="py-[clamp(1rem,2.2vw,2.5rem)]">
        <SpotlightWordmark />
      </div>
      <p className="relative border-t border-separator-border px-[max(clamp(1.25rem,4vw,4rem),50vw-41rem)] py-5 text-body-regular text-text-secondary">
        © 2026 Fastik Label &amp; Supply Inc. All rights reserved.
      </p>
    </footer>
  );
}
