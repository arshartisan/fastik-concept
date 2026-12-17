"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { CylinderCarousel } from "@/components/beui/cylinder-carousel";
import { PauseOffscreen } from "@/components/hero/pause-offscreen";
import { cx } from "@/utils/cx";
import { FilmLens } from "./film-lenses";
import { Reveal } from "./reveal";

const CAPABILITIES = [
  { id: "print", title: "Full color flexographic print", body: "Wide web printing up to 59″ with HD resolution for premium shelf-ready graphics. In-house HD plate making ensures color consistency." },
  { id: "vent", title: "Laser venting", body: "Precision micro-perforation for breathable packaging. Critical for fresh produce, salad bags, and modified atmosphere applications." },
  { id: "barrier", title: "Barrier engineering", body: "Custom barriers for oxygen, moisture, aroma, and light, engineered to exact shelf-life and performance specifications." },
  { id: "base", title: "Extrusion coated substrate", body: "In-house extrusion coating for paper-based and fiber substrates with functional barrier layers, the foundation of sustainable transitions." },
  { id: "seal", title: "Food-safe seal", body: "Peelable, resealable, weld and cold seal structures, made under SQF certification with food-contact approved materials." },
];
const N = CAPABILITIES.length;

const arrow =
  "flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/35 text-text-white outline-none transition-colors hover:border-ink-amber hover:bg-ink-amber hover:text-ink-black focus-visible:ring-2 focus-visible:ring-ink-amber focus-visible:ring-offset-2 focus-visible:ring-offset-ink-green";

/** Magnified film samples on a rolling cylinder; the centred one explains itself below. */
export function Capabilities() {
  // Counts on without limit so the wheel always rolls the short way round.
  const [index, setIndex] = useState(0);
  const active = ((index % N) + N) % N;
  const item = CAPABILITIES[active];

  return (
    <section id="capabilities" className="overflow-hidden bg-ink-green section-y text-text-white">
      <Reveal className="wrap-page mb-8 grid gap-5 lg:mb-10 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="max-w-[12ch] text-section">Engineered layer by layer</h2>
        <p className="max-w-[44ch] text-lead text-white/85 lg:justify-self-end">State-of-the-art converting and printing, from concept to finished roll.</p>
      </Reveal>
      <PauseOffscreen>
        <CylinderCarousel index={index} onIndexChange={setIndex} label="Capabilities" itemSize={320}>
          {CAPABILITIES.map((c, i) => (
            <div key={c.id} className="size-full" data-lens-idle={i === active ? undefined : ""}>
              <FilmLens view={c.id} />
            </div>
          ))}
        </CylinderCarousel>
      </PauseOffscreen>
      <div className="wrap-page mt-8 grid grid-cols-2 items-start gap-6 md:grid-cols-[3rem_minmax(0,1fr)_3rem]">
        <button type="button" aria-label="Previous capability" onClick={() => setIndex(index - 1)} className={cx(arrow, "order-2 justify-self-end md:order-none")}>
          <RiArrowLeftLine aria-hidden className="size-5" />
        </button>
        <div aria-live="polite" className="order-1 col-span-2 min-h-44 text-center md:order-none md:col-span-1 md:min-h-32">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
              <h3 className="text-subsection">{item.title}</h3>
              <p className="mx-auto mt-3 max-w-[54ch] text-headline-regular text-white/85">{item.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next capability" onClick={() => setIndex(index + 1)} className={cx(arrow, "order-3 md:order-none")}>
          <RiArrowRightLine aria-hidden className="size-5" />
        </button>
      </div>
    </section>
  );
}
