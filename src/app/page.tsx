import Image from "next/image";
import { RiCheckLine } from "@remixicon/react";
import { AutoTabExplorer, type ExplorerModule } from "@/components/focaldive/auto-tab-explorer/auto-tab-explorer";
import { CountUp } from "@/components/focaldive/count-up/count-up";
import { LifecycleTimeline } from "@/components/focaldive/lifecycle-timeline/lifecycle-timeline";
import { ScrollLitText } from "@/components/focaldive/scroll-lit-text/scroll-lit-text";
import { WordReveal } from "@/components/focaldive/word-rise-reveal/word-rise-reveal";
import { PackagingLine } from "@/components/hero/packaging-line";
import { Capabilities } from "@/components/sections/capabilities";
import { Cta } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { IndustryPanels } from "@/components/sections/industries";
import { MaterialPaths } from "@/components/sections/material-paths";
import { Reach } from "@/components/sections/reach";
import { SiteHeader } from "@/components/sections/site-header/site-header";
import { Reveal } from "@/components/sections/reveal";
import { LINKS } from "@/lib/site";

const CERTS = ["SQF certified", "Food safe", "GMP compliant", "Compostable certified"];

const STATS = [
  { to: 59, suffix: "″", label: "Maximum web width for wide format printing" },
  { to: 3, label: "Manufacturing locations: BC, AZ and NC" },
  { to: 10, suffix: "+", label: "Packaging solutions in the range" },
  { to: 8, label: "Food and beverage industries served" },
];

const SOLUTIONS = [
  {
    id: "lidding-films",
    title: "Peelable & resealable lidding films",
    kicker: "Food & beverage",
    body: "Custom lidding films for PET and PP containers, including peelable, resealable, MAP, and weld-seal structures. Engineered for reliable adhesion, package clarity, and barrier performance on high-speed food packaging lines.",
    img: "lidding",
    alt: "Clear lidding film peeling back from a container of grain salad",
  },
  {
    id: "salad-bags",
    title: "Salad bag & fresh produce roll stock",
    kicker: "Fresh produce",
    body: "High-clarity, breathable roll stock for salads and fresh produce. Customized oxygen transmission rates using laser venting or high-OTR film to extend shelf life and protect freshness.",
    img: "produce",
    alt: "Printed clear bags of salad greens on a grocery shelf",
  },
  {
    id: "cold-seal",
    title: "Cold seal packaging film",
    kicker: "Confectionery & snack",
    body: "Cold seal films for heat-sensitive products. Sealing without heat protects product integrity and enables faster line speeds, while high-impact printed graphics keep the package working hard on shelf.",
    img: "cold-seal",
    alt: "Snack bars in amber, cream and black printed wrappers",
  },
];

const photoLink =
  "inline-flex h-10 items-center rounded-full px-4 text-body-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ink-amber focus-visible:ring-offset-2";

const MODULES: ExplorerModule[] = SOLUTIONS.map((s) => ({
  id: s.id,
  title: s.title,
  kicker: s.kicker,
  body: s.body,
  visual: <Image src={`/images/${s.img}.webp`} alt={s.alt} fill sizes="(min-width: 1024px) 58vw, 92vw" className="object-cover" />,
  actions: (
    <a href={LINKS.contact} className={`${photoLink} bg-ink-white text-ink-black hover:bg-ink-amber`}>Get a sample</a>
  ),
}));

const PILLARS = [
  { title: "In-house innovation center", body: "Dedicated R&D and Sustainable Packaging Lab for emerging materials, barrier engineering, and next-generation structure development." },
  { title: "SQF certified food safety", body: "Rigorous food safety standards across all facilities. Every Fastik product is manufactured under SQF certified food-safe conditions." },
  { title: "North American manufacturing", body: "Strategic facilities in Vancouver, Phoenix and Charlotte deliver coast-to-coast reach with faster lead times and supply chain security." },
];

const STEPS = [
  { title: "Discovery & consultation", body: "We meet with your team to understand product specs, shelf-life targets, sustainability goals, and brand standards." },
  { title: "Engineering & R&D", body: "Our packaging engineers develop structure options. The Innovation Lab conducts barrier and compatibility testing." },
  { title: "Proof & sampling", body: "HD press proofs and physical samples are produced for your approval before production commitments." },
  { title: "Production & delivery", body: "Manufactured under SQF food safety standards at your nearest Fastik facility, delivered on time." },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-ink-black px-4 py-2 text-text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero: the promise, over the line that makes it */}
        <section className="relative overflow-hidden bg-ink-white xl:h-[min(calc(100svh-4rem),47vw,44rem)] xl:min-h-[34rem]">
          <div className="relative z-10 wrap-page pt-[clamp(2rem,3vw,3.5rem)] xl:pointer-events-none xl:max-2xl:pt-6">
            <h1 className="max-w-[17ch] text-hero text-text-primary xl:text-[clamp(2.75rem,3.4vw,4rem)]">
              <WordReveal text="Flexible packaging designed for performance" />
            </h1>
            <p className="mt-6 max-w-[54ch] text-lead text-text-secondary xl:max-w-[50ch] xl:max-2xl:mt-4">
              Strategic supply, coast to coast. From flexible films and lidding to compostable alternatives and cold seal, we make innovative, sustainable packaging for food brands.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 xl:max-2xl:mt-5 xl:pointer-events-auto xl:w-fit">
              <Cta href={LINKS.contact} arrow>Request samples</Cta>
              <Cta href={LINKS.contact} tone="outline" className="bg-background-full">Talk to an engineer</Cta>
            </div>
          </div>
          <PackagingLine className="relative mt-8 h-[clamp(24rem,66vw,44rem)] overflow-hidden xl:absolute xl:inset-y-0 xl:right-0 xl:left-[14%] xl:mt-0 xl:h-auto xl:overflow-visible 2xl:left-0" />
        </section>
        <div className="dark bg-background-full">
          <ul className="wrap-page flex flex-wrap justify-between gap-x-8 gap-y-3 py-6" aria-label="Certifications">
            {CERTS.map((c) => (
              <li key={c} className="flex items-center gap-2 text-headline-medium text-text-primary">
                <RiCheckLine aria-hidden className="size-5 text-ink-amber" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Figures */}
        <section aria-label="Fastik in numbers" className="wrap-page grid grid-cols-2 gap-x-8 gap-y-10 py-12 lg:grid-cols-4 lg:py-14">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-stat text-text-primary">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-3 max-w-[24ch] text-headline-regular text-text-secondary">{s.label}</p>
            </div>
          ))}
        </section>

        {/* Solutions */}
        <section id="solutions" className="bg-background-secondary-default section-y">
          <div className="wrap-page">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 lg:mb-12">
              <div>
                <h2 className="max-w-[14ch] text-section">Engineered for every format</h2>
                <p className="mt-5 max-w-[56ch] text-lead text-text-secondary">
                  From recycle friendly flexible films to compostable fiber alternatives, Fastik manufactures the full spectrum of modern retail packaging formats.
                </p>
              </div>
              <Cta href={LINKS.contact} tone="black" arrow>Request samples</Cta>
            </Reveal>
            <AutoTabExplorer modules={MODULES} label="Packaging solutions" />
          </div>
        </section>

        {/* Why Fastik */}
        <section id="why" className="section-y">
          <div className="wrap-page">
            <Reveal>
              <h2 className="max-w-[18ch] text-section">More than a converter. A packaging innovation partner.</h2>
            </Reveal>
            <ScrollLitText
              className="mt-12 max-w-[42ch] text-subsection font-medium text-text-primary lg:ms-auto lg:mt-14"
              parts={[
                "Fastik is a North American packaging innovation company, not a regional print shop. We combine advanced converting capabilities with in-house R&D, HD plate making, and proprietary sustainable material development to help food brands stay ahead.",
              ]}
            />
            <div className="mt-12 grid border-t border-border-button-hover lg:mt-16 lg:grid-cols-3">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.1} className="border-b border-border-button-hover py-8 lg:border-b-0 lg:not-first:border-s lg:not-first:ps-8 lg:not-last:pe-8">
                  <h3 className="text-title-2-semibold">{p.title}</h3>
                  <p className="mt-3 text-headline-regular text-text-secondary">{p.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Capabilities />

        {/* Industries */}
        <section id="industries" className="section-y">
          <Reveal className="wrap-page mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div>
              <h2 className="max-w-[16ch] text-section">Purpose-built for food & beverage</h2>
              <p className="mt-5 max-w-[56ch] text-lead text-text-secondary">
                Deep category expertise. We understand the shelf, the supply chain, and the compliance requirements of each segment.
              </p>
            </div>
            <Cta href={LINKS.contact} tone="black" arrow>Talk to an engineer</Cta>
          </Reveal>
          <IndustryPanels />
        </section>

        {/* Sustainability */}
        <section id="sustainability" className="bg-ink-amber section-y">
          <div className="wrap-page grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="max-w-[13ch] text-section text-ink-black">Packaging that’s better for the planet</h2>
              <p className="mt-6 max-w-[50ch] text-lead text-ink-black/85">
                Consumer expectations, retail requirements, and legislative mandates are converging on one clear direction. Through our in-house Sustainable Packaging Lab, we develop next-generation structures that meet performance requirements while reducing environmental impact.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Cta href={LINKS.contact} tone="black" arrow>Request an assessment</Cta>
              </div>
            </Reveal>
            <MaterialPaths />
          </div>
        </section>

        <Reach />

        {/* Process */}
        <section id="process" className="section-y">
          <div className="wrap-page">
            <Reveal className="mb-10 lg:mb-14">
              <h2 className="text-section">From specification to shelf</h2>
            </Reveal>
            <LifecycleTimeline steps={STEPS} />
          </div>
        </section>

        {/* Closing call to action */}
        <section id="contact" className="dark relative isolate flex min-h-[min(80svh,38rem)] items-end overflow-hidden bg-background-full">
          <Image
            src="/images/grocery-aisle.webp"
            alt="A parent and child choosing a bag of salad from a grocery shelf"
            fill
            sizes="100vw"
            className="-z-10 object-cover object-[78%_50%]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink-black via-ink-black/40 to-transparent lg:bg-linear-to-r lg:via-ink-black/50" />
          <div className="wrap-page py-14 lg:py-20">
            <Reveal>
              <h2 className="max-w-[12ch] text-hero text-text-white">Ready to elevate your packaging?</h2>
              <p className="mt-6 max-w-[42ch] text-lead text-white/85">
                Talk to a Fastik packaging engineer. Get samples. Request a sustainability assessment. We’re ready when you are.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Cta href={LINKS.mailSamples} arrow>Request samples</Cta>
                <Cta href={LINKS.mailConsultation} tone="outline" className="border-white/50 text-text-white hover:bg-white/10">Book a consultation</Cta>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
