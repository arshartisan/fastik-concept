"use client";

import { motion, useReducedMotion } from "motion/react";

/** Line drawings trace themselves in on view, after LENS Line Drawing Cards. */
const PATHS = [
  {
    title: "Recyclable mono materials",
    body: "PE and PP structures designed for existing recycling streams",
    // A film roll paying out a single sheet.
    d: ["M22 44a18 18 0 1 0 36 0a18 18 0 1 0-36 0", "M34 44a6 6 0 1 0 12 0a6 6 0 1 0-12 0", "M40 62H92V72H30", "M40 26H50"],
  },
  {
    title: "Compostable packaging line",
    body: "Certified compostable and home compostable structures",
    d: ["M50 78V44", "M50 52C50 32 64 20 86 20C86 42 72 54 50 52Z", "M50 64C50 50 38 40 18 40C20 56 32 66 50 64Z", "M28 80H74"],
  },
  {
    title: "Extrusion coated paper",
    body: "Fiber-based packaging with functional barrier coatings",
    d: ["M24 14H62L80 32V82H24Z", "M62 14V32H80", "M34 46H70M34 57H70M34 68H56"],
  },
  {
    title: "Water-based ink systems",
    body: "Reduced solvent emissions, cleaner production process",
    d: ["M50 12C66 34 76 46 76 58A26 26 0 0 1 24 58C24 46 34 34 50 12Z", "M36 58A14 14 0 0 0 50 72"],
  },
];

export function MaterialPaths() {
  const reduce = useReducedMotion();
  return (
    <ul className="grid border-t border-ink-black/25 sm:grid-cols-2">
      {PATHS.map((p, i) => (
        <li key={p.title} className="border-b border-ink-black/25 py-8 sm:odd:border-e sm:odd:pe-8 sm:even:ps-8">
          <motion.svg
            viewBox="0 0 100 100"
            aria-hidden
            className="-ms-3 size-24"
            fill="none"
            stroke="var(--ink-black)"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.6 }}
          >
            {p.d.map((d, k) => (
              <motion.path
                key={d}
                d={d}
                variants={{
                  hidden: { pathLength: 0, opacity: 0 },
                  show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: i * 0.12 + k * 0.18 }, opacity: { duration: 0.01, delay: i * 0.12 + k * 0.18 } } },
                }}
              />
            ))}
          </motion.svg>
          <h3 className="mt-5 text-title-3-semibold text-ink-black">{p.title}</h3>
          <p className="mt-1.5 max-w-[32ch] text-headline-regular text-ink-black/80">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}
