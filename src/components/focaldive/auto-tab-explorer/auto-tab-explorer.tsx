"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Tab, TabList, TabPanel, Tabs, type Key } from "react-aria-components";
import { cx } from "@/utils/cx";

/**
 * LENS Auto Tab Explorer, with the browser frame swapped for a large
 * photograph. Tabs advance on their own while on screen; hover or keyboard
 * focus pauses them. The progress hairline shows how long is left.
 */
export type ExplorerModule = { id: string; title: string; kicker: string; body: string; visual: ReactNode; actions: ReactNode };

const EASE = [0.22, 1, 0.36, 1] as const;

export function AutoTabExplorer({ modules, duration = 7000, label }: { modules: ExplorerModule[]; duration?: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<Key>(modules[0].id);
  const [held, setHeld] = useState(false);
  const index = Math.max(0, modules.findIndex((m) => m.id === selected));
  const running = inView && !held && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setSelected(modules[(index + 1) % modules.length].id), duration);
    return () => clearTimeout(t);
  }, [index, modules, running, duration]);

  return (
    <div
      ref={ref}
      className="@container w-full"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <Tabs
        selectedKey={selected}
        onSelectionChange={setSelected}
        orientation="vertical"
        className="grid gap-8 @4xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] @4xl:gap-16"
      >
        <TabList aria-label={label} className="flex flex-col self-end">
          {modules.map((m) => (
            <Tab
              key={m.id}
              id={m.id}
              className={({ isFocusVisible }) =>
                cx("group relative cursor-pointer border-t border-border-button-hover py-6 outline-none @4xl:py-7", isFocusVisible && "rounded-lg ring-2 ring-border-focus-ring")
              }
            >
              {({ isSelected }) => (
                <>
                  <span className={cx("block text-subsection transition-colors duration-300", isSelected ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary")}>
                    {m.title}
                  </span>
                  <AnimatePresence initial={false}>
                    {isSelected ? (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                        className="block overflow-hidden text-headline-regular text-text-secondary"
                      >
                        <span className="block max-w-[52ch] pt-3">{m.body}</span>
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                  {isSelected ? (
                    <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 overflow-hidden">
                      <motion.span
                        key={`${m.id}-${running}`}
                        className="block h-full origin-left bg-ink-amber"
                        initial={{ scaleX: running ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: running ? duration / 1000 : 0, ease: "linear" }}
                      />
                    </span>
                  ) : null}
                </>
              )}
            </Tab>
          ))}
        </TabList>

        <div className="relative order-first aspect-[4/3] overflow-hidden rounded-3xl bg-background-secondary-default @4xl:order-none @4xl:aspect-[3/2]">
          {modules.map((m) => (
            <TabPanel key={m.id} id={m.id} shouldForceMount className={cx("absolute inset-0 outline-none", m.id === selected ? "z-10" : "z-0")}>
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={m.id === selected ? { opacity: 1, scale: 1 } : { opacity: 0, scale: reduce ? 1 : 1.05 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                {m.visual}
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 bg-linear-to-t from-ink-black/80 to-transparent p-4 pt-24 @xl:p-6 @xl:pt-28">
                  <span className="hidden text-headline-medium text-text-white @xl:block">{m.kicker}</span>
                  <span className="flex flex-wrap gap-2">{m.actions}</span>
                </div>
              </motion.div>
            </TabPanel>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
