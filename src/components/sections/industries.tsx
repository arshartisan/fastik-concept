"use client";

import { useState } from "react";
import Image from "next/image";
import { cx } from "@/utils/cx";

const INDUSTRIES = [
  { title: "Fresh produce & salad", body: "Breathable films, laser venting, MAP and modified atmosphere", img: "produce", pos: "50% 50%" },
  { title: "Frozen foods", body: "Low-temperature barrier structures, cold seal, fiber trays", img: "frozen", pos: "50% 30%" },
  { title: "Snack foods", body: "High-graphics roll stock, barrier films, stand-up pouches", img: "cold-seal", pos: "45% 50%" },
  { title: "Prepared & ready-to-eat", body: "Peelable lidding, MAP films, portion control packaging", img: "lidding", pos: "45% 60%" },
  { title: "Beverage & container", body: "Beverage labels, roll-fed bottle labels, shrink sleeves", img: "beverage", pos: "48% 50%" },
];

/**
 * Five photographs sharing one row. The one under the pointer (or focus) widens
 * and shows its detail. Below lg they become a swipeable strip, all captioned.
 */
export function IndustryPanels() {
  const [active, setActive] = useState(0);
  return (
    <ul className="flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,4rem)] gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-4 [scrollbar-width:none] lg:mx-auto lg:h-[min(60svh,30rem)] lg:max-w-[90rem] lg:overflow-visible lg:pb-0">
      {INDUSTRIES.map((it, i) => {
        const on = i === active;
        return (
          <li
            key={it.title}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            style={{ "--grow": on ? 4.2 : 1 } as React.CSSProperties}
            className="relative aspect-[3/4] w-[78vw] max-w-[22rem] shrink-0 snap-start overflow-hidden rounded-3xl bg-ink-black lg:aspect-auto lg:w-auto lg:max-w-none lg:min-w-0 lg:shrink lg:basis-0 lg:grow-(--grow) lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          >
            <button type="button" aria-pressed={on} onClick={() => setActive(i)} className="absolute inset-0 cursor-default text-start rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-ink-amber focus-visible:ring-inset">
              <Image
                src={`/images/${it.img}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 60vw, 78vw"
                style={{ objectPosition: it.pos }}
                className={cx("-z-0 object-cover transition-[filter] duration-700", on ? "" : "lg:brightness-[0.72]")}
              />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink-black/90 via-ink-black/45 to-transparent" />
              <span
                className={cx(
                  "absolute inset-x-0 bottom-0 flex w-full items-end justify-between gap-4 p-6 transition-opacity duration-500 lg:w-[34rem] lg:max-w-[46vw]",
                  on ? "lg:opacity-100 lg:delay-200" : "lg:opacity-0 lg:duration-150",
                )}
              >
                <span>
                  <span className="block text-subsection text-text-white">{it.title}</span>
                  <span className="mt-2 block text-headline-regular text-white/85">{it.body}</span>
                </span>
              </span>
              {/* Closed panels carry their name up the side. */}
              <span
                aria-hidden
                className={cx(
                  "absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 text-title-3-medium whitespace-nowrap text-text-white transition-opacity duration-300 [writing-mode:vertical-rl] lg:block",
                  on ? "opacity-0" : "opacity-100 delay-200",
                )}
              >
                {it.title}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
