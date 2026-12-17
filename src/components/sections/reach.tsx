"use client";

import { useState } from "react";
import Image from "next/image";
import { ReachGlobe, type GlobePin } from "@/components/focaldive/reach-globe/reach-globe";
import { cx } from "@/utils/cx";
import { Reveal } from "./reveal";

const SITES = [
  {
    city: "Vancouver, British Columbia",
    role: "Headquarters",
    address: "9703-199A St, Langley, BC V1M 2X7, Canada",
    body: "Corporate headquarters and primary manufacturing facility. R&D, Innovation Center, and executive offices.",
    img: "vancouver",
  },
  {
    city: "Phoenix, Arizona",
    role: "US manufacturing",
    address: "10199 West Van Buren St., Suite B-2 and B-12, Tolleson, AZ 85353",
    body: "Western US manufacturing and distribution hub. Serving the Southwest, West Coast, and Mexico markets.",
    img: "phoenix",
  },
  {
    city: "Charlotte, North Carolina",
    role: "US manufacturing",
    address: "9410 D. Ducks Lane, Suite A, Charlotte, NC 28273",
    body: "Eastern US manufacturing and distribution hub. Serving the Southeast, Northeast, and Mid-Atlantic markets.",
    img: "charlotte",
  },
];

const PINS: GlobePin[] = [
  { label: "Vancouver", lat: 49.1, lon: -122.67 },
  { label: "Phoenix", lat: 33.45, lon: -112.26, below: true },
  { label: "Charlotte", lat: 35.13, lon: -80.9 },
];

/** Facility list and globe share one selection: pointing at a plant turns the globe to it. */
export function Reach() {
  const [active, setActive] = useState(0);
  return (
    <section id="locations" className="dark overflow-hidden bg-background-full section-y">
      <div className="wrap-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <h2 className="max-w-[13ch] text-section text-text-primary">North American manufacturing reach</h2>
            <p className="mt-5 max-w-[48ch] text-lead text-text-secondary">
              Three strategically positioned facilities across the United States and Canada deliver consistent quality, faster lead times, and domestic supply chain security.
            </p>
          </Reveal>
          <ul className="mt-10">
            {SITES.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.city} onPointerEnter={() => setActive(i)} className="border-t border-separator-border last:border-b">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="flex w-full cursor-pointer items-baseline justify-between gap-4 py-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                  >
                    <span className={cx("text-subsection transition-colors duration-300", on ? "text-text-primary" : "text-text-secondary")}>{s.city}</span>
                    <span className="hidden shrink-0 text-body-medium text-text-secondary sm:block">{s.role}</span>
                  </button>
                  <div
                    inert={!on}
                    className={cx("grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-5 pb-6 sm:grid-cols-[13rem_minmax(0,1fr)]">
                        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                          <Image src={`/images/${s.img}.webp`} alt={`Fastik facility in ${s.city}`} fill sizes="(min-width: 640px) 13rem, 90vw" className="object-cover" />
                        </div>
                        <div>
                          <p className="text-headline-regular text-text-secondary">{s.body}</p>
                          <address className="mt-2 text-body-regular text-text-secondary not-italic">{s.address}</address>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <ReachGlobe pins={PINS} active={active} className="aspect-square w-full max-w-[36rem] justify-self-center" />
      </div>
    </section>
  );
}
