"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, type Variants } from "motion/react";
import { cx } from "@/utils/cx";

export type LifecycleStep = { title: string; body: string };

const EASE = [0.22, 1, 0.36, 1] as const;
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/**
 * LENS Lifecycle Timeline, simplified to one step per phase. The amber rail
 * fills as it scrolls past: vertical when narrow, four columns from 64rem.
 */
export function LifecycleTimeline({ steps, className }: { steps: LifecycleStep[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div className={cx("@container w-full", className)}>
      <div ref={ref} className="relative">
        <div aria-hidden className="absolute start-[9px] top-2 bottom-2 w-0.5 bg-separator-border @5xl:inset-x-0 @5xl:top-[9px] @5xl:bottom-auto @5xl:h-0.5 @5xl:w-auto" />
        <motion.div aria-hidden style={reduce ? undefined : { scaleY: progress }} className="absolute start-[9px] top-2 bottom-2 w-0.5 origin-top bg-ink-amber @5xl:hidden" />
        <motion.div aria-hidden style={reduce ? undefined : { scaleX: progress }} className="absolute inset-x-0 top-[9px] hidden h-0.5 origin-left bg-ink-amber @5xl:block" />
        <motion.ol
          className="grid gap-12 @5xl:grid-cols-4 @5xl:gap-8"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: "some", margin: "0px 0px -12% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {steps.map((s, i) => (
            <motion.li key={s.title} variants={item} className="relative ps-12 @5xl:ps-0 @5xl:pt-14">
              <span aria-hidden className="absolute start-0 top-0 grid size-5 place-items-center rounded-full bg-ink-black">
                <span className="size-2 rounded-full bg-ink-amber" />
              </span>
              <p className="text-body-medium text-text-secondary">Step {i + 1}</p>
              <h3 className="mt-2 text-subsection text-text-primary">{s.title}</h3>
              <p className="mt-3 max-w-[34ch] text-headline-regular text-text-secondary">{s.body}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}
