import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Check, Star } from "lucide-react";
import { useRef } from "react";
import { company, mailto } from "@/components/site/company";
import { HeroCanvas } from "@/components/site/HeroCanvas";
import {
  Magnetic,
  Reveal,
  RisingWords,
  ScrollText,
  SpotlightCard,
} from "@/components/site/motion";
import { FloatingShape, popButton, ScrollBand, Sticker } from "@/components/site/playful";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Die IT Jobs – IT-Jobs und IT-Fachkräfte aus Hamburg" },
      {
        name: "description",
        content:
          "Die IT Jobs bringt IT-Fachkräfte und Unternehmen zusammen – persönlich, schnell und mit technischem Verständnis. Aus Hamburg.",
      },
      { property: "og:title", content: "Die IT Jobs – IT-Jobs und IT-Fachkräfte aus Hamburg" },
      {
        property: "og:description",
        content: "IT-Jobs, die richtig gut passen. Für Fachkräfte und Unternehmen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const spring = { type: "spring", stiffness: 160, damping: 12 } as const;

const tech = [
  "Cloud",
  "DevOps",
  "Java",
  "TypeScript",
  "Python",
  "SAP",
  "Kubernetes",
  "Data & KI",
  "IT-Security",
  ".NET",
  "Embedded",
  "Scrum",
];

const services = [
  {
    tag: "Für IT-Fachkräfte",
    title: "Ein Job, der zu Ihnen passt.",
    text: "Wir hören erst zu und schlagen dann vor: Stellen, die zu Ihrem Können, Ihren Zielen und Ihrem Leben passen.",
    points: [
      "Persönliche Beratung statt Massenpost",
      "Ehrliche Einblicke in Team und Technik",
      "Begleitung bis zum Vertrag",
    ],
    cta: "Jetzt bewerben",
    career: true,
    card: "bg-sky text-background",
    soft: "text-background/80",
    tilt: "md:-rotate-1",
  },
  {
    tag: "Für Unternehmen",
    title: "Die richtigen Leute für Ihre IT.",
    text: "Sie beschreiben die Aufgabe, wir finden die Menschen dafür – fest angestellt oder für ein Projekt.",
    points: [
      "Festanstellung und Projektbesetzung",
      "Vorauswahl mit technischem Verständnis",
      "Wenige, wirklich passende Profile",
    ],
    cta: "Position besetzen",
    career: false,
    card: "bg-candy text-foreground",
    soft: "text-foreground/80",
    tilt: "md:rotate-1",
  },
];

const focus = [
  { name: "Softwareentwicklung", detail: "Frontend · Backend · Fullstack · Mobile", fill: "bg-sun" },
  { name: "Cloud & DevOps", detail: "AWS · Azure · Kubernetes · Plattformbetrieb", fill: "bg-mint" },
  { name: "Data & KI", detail: "Data Engineering · Analytics · Machine Learning", fill: "bg-candy" },
  { name: "IT-Sicherheit", detail: "Security Engineering · Compliance · Audits", fill: "bg-sun" },
  { name: "SAP & ERP", detail: "Beratung · Entwicklung · Einführung", fill: "bg-mint" },
  { name: "Projekt & Führung", detail: "Projektleitung · Product Owner · IT-Leitung", fill: "bg-candy" },
];

const steps = [
  {
    title: "Kennenlernen",
    text: "Wir hören zu: Rolle, Team, Technik – und was Ihnen wirklich wichtig ist.",
  },
  {
    title: "Suche & Ansprache",
    text: "Wir sprechen gezielt Menschen an, die fachlich und persönlich passen.",
  },
  {
    title: "Vorstellung",
    text: "Sie erhalten wenige, geprüfte Profile statt eines Stapels Lebensläufe.",
  },
  {
    title: "Start",
    text: "Wir begleiten Gespräche, Vertrag und die ersten Wochen im neuen Team.",
  },
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.18em] text-foreground">
      <span className="text-primary">{index}</span>
      {children}
    </p>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.85], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen items-center overflow-hidden">
      <HeroCanvas />

      <FloatingShape className="right-[7%] top-[16%] hidden size-32 lg:block">
        <div className="size-full rounded-full border-2 border-foreground bg-sky shadow-pop" />
      </FloatingShape>
      <FloatingShape className="right-[24%] top-[30%] hidden size-20 lg:block" delay={0.4}>
        <div className="flex size-full rotate-12 items-center justify-center rounded-2xl border-2 border-foreground bg-mint font-mono text-xl font-medium shadow-pop">
          {"{ }"}
        </div>
      </FloatingShape>
      <FloatingShape className="right-[10%] top-[46%] hidden h-14 w-36 lg:block" delay={0.8}>
        <div className="flex size-full -rotate-6 items-center justify-center rounded-full border-2 border-foreground bg-candy font-mono text-lg font-medium shadow-pop">
          {"</>"}
        </div>
      </FloatingShape>
      <FloatingShape className="left-[46%] top-[13%] hidden size-14 md:block" delay={0.2} amount={10}>
        <Star className="size-full fill-sun stroke-foreground stroke-[1.5]" />
      </FloatingShape>

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 md:px-8"
      >
        <motion.p
          initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ ...spring, delay: 0.2 }}
          className="inline-flex items-center gap-2.5 rounded-full border-2 border-foreground bg-card px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.18em]"
        >
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
          </span>
          IT-Personalvermittlung · Hamburg
        </motion.p>

        <h1 className="mt-8 text-[clamp(3rem,10.5vw,9.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          <motion.span
            initial={{ scale: 0, rotate: -14 }}
            animate={{ scale: 1, rotate: -3 }}
            transition={{ ...spring, delay: 0.35 }}
            className="mb-2 mr-[0.2em] inline-block origin-left rounded-[0.22em] border-2 border-foreground bg-sun px-[0.18em] pb-[0.06em] shadow-pop"
          >
            IT-Jobs,
          </motion.span>
          <br />
          <RisingWords text="die richtig gut" delay={0.55} />
          <br className="hidden sm:block" />
          <RisingWords
            text="passen."
            delay={0.85}
            className="font-display font-normal italic tracking-[-0.02em] text-primary"
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl">
            Die IT Jobs bringt IT-Fachkräfte und Unternehmen zusammen – persönlich, schnell und mit
            echtem Verständnis für Technik.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <motion.div whileHover={{ scale: 1.05, rotate: -2 }} whileTap={{ scale: 0.95 }} transition={spring}>
              <Link to="/karriere" className={`${popButton} bg-primary text-primary-foreground`}>
                Jetzt bewerben
                <ArrowUpRight className="size-5" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, rotate: 2 }} whileTap={{ scale: 0.95 }} transition={spring}>
              <a href="#kontakt" className={`${popButton} bg-card`}>
                Talente finden
              </a>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#leistungen"
        aria-label="Nach unten scrollen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-foreground bg-card"
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  );
}

function Marquee() {
  const items = [...tech, ...tech];
  return (
    <div
      className="-rotate-1 scale-105 overflow-hidden border-y-2 border-border bg-sun py-5"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 pr-8 font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight md:text-5xl"
          >
            {item}
            <Star className="size-6 fill-primary stroke-foreground" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="leistungen" className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <Reveal>
        <SectionLabel index="01">Leistungen</SectionLabel>
        <h2 className="mt-6 max-w-4xl text-5xl font-extrabold leading-[1] tracking-[-0.04em] md:text-7xl">
          Zwei Seiten, <span className="font-display font-normal italic text-primary">ein</span>{" "}
          Ziel.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.tag} delay={i * 0.12}>
            <motion.div whileHover={{ y: -8, rotate: 0 }} transition={spring} className={`h-full ${s.tilt}`}>
              <SpotlightCard
                className={`group h-full overflow-hidden rounded-[2rem] border-2 border-foreground p-8 shadow-pop md:p-12 ${s.card}`}
              >
                <div className="relative">
                  <p className="inline-block rounded-full border-2 border-current px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.18em]">
                    {s.tag}
                  </p>
                  <h3 className="mt-6 text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-6xl">
                    {s.title}
                  </h3>
                  <p className={`mt-5 max-w-md text-lg leading-relaxed ${s.soft}`}>{s.text}</p>
                  <ul className="mt-8 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 font-medium">
                        <Check className="mt-1 size-5 shrink-0" strokeWidth={3} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {s.career ? (
                    <Link
                      to="/karriere"
                      className="mt-10 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-sun px-6 py-3 font-semibold text-foreground transition-transform hover:-rotate-2 hover:scale-105"
                    >
                      {s.cta}
                      <ArrowUpRight className="size-5" />
                    </Link>
                  ) : (
                    <a
                      href={mailto}
                      className="mt-10 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-6 py-3 font-semibold text-foreground transition-transform hover:rotate-2 hover:scale-105"
                    >
                      {s.cta}
                      <ArrowUpRight className="size-5" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-44">
        <ScrollText
          text="Gute IT entsteht nicht aus Lebensläufen, sondern aus Menschen, die zur Aufgabe und zum Team passen. Genau dafür nehmen wir uns Zeit."
          className="font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] md:text-7xl"
        />
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section id="schwerpunkte" className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <Reveal>
        <SectionLabel index="02">Schwerpunkte</SectionLabel>
        <h2 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1] tracking-[-0.04em] md:text-7xl">
          Hier kennen wir uns{" "}
          <span className="font-display font-normal italic text-primary">aus.</span>
        </h2>
      </Reveal>
      <ul className="mt-16 border-t-2 border-border">
        {focus.map((f, i) => (
          <motion.li
            key={f.name}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ ...spring, delay: i * 0.06 }}
            className="group relative overflow-hidden border-b-2 border-border"
          >
            <span
              className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${f.fill}`}
            />
            <div className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 px-2 py-7 transition-[padding] duration-500 group-hover:px-6 md:gap-10 md:py-9">
              <span className="font-mono text-sm font-medium text-primary">0{i + 1}</span>
              <div className="min-w-0 md:flex md:items-baseline md:justify-between md:gap-8">
                <h3 className="text-2xl font-extrabold tracking-[-0.03em] md:text-5xl">{f.name}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground md:mt-0 md:text-right">
                  {f.detail}
                </p>
              </div>
              <ArrowUpRight className="size-7 shrink-0 -translate-x-3 rotate-45 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:rotate-0 group-hover:opacity-100" />
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="ablauf" className="border-y-2 border-border bg-mint">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:px-8 md:py-40">
        <div className="md:sticky md:top-32 md:self-start">
          <Reveal>
            <SectionLabel index="03">Ablauf</SectionLabel>
            <h2 className="mt-6 text-5xl font-extrabold leading-[1] tracking-[-0.04em] md:text-7xl">
              In vier Schritten zum{" "}
              <span className="font-display font-normal italic">Treffer.</span>
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-foreground/80">
              Klar, persönlich und ohne Umwege – vom ersten Gespräch bis zum ersten Arbeitstag.
            </p>
          </Reveal>
        </div>
        <div ref={ref} className="relative pl-12 md:pl-16">
          <span className="absolute bottom-0 left-3 top-0 w-1 rounded-full bg-foreground/15" />
          <motion.span
            style={{ scaleY }}
            className="absolute bottom-0 left-3 top-0 w-1 origin-top rounded-full bg-foreground"
          />
          <ol className="space-y-10">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0.6, scale: 0.94, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ margin: "-30% 0px -30% 0px" }}
                transition={spring}
                className="relative rounded-[2rem] border-2 border-foreground bg-card p-7 shadow-pop md:p-10"
              >
                <span className="absolute -left-12 top-9 flex size-7 -translate-x-[calc(50%-0.875rem)] items-center justify-center rounded-full border-2 border-foreground bg-sun font-mono text-xs font-medium md:-left-16">
                  {i + 1}
                </span>
                <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  Schritt 0{i + 1}
                </span>
                <h3 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function CareerTeaser() {
  return (
    <section className="relative overflow-hidden bg-sky py-24 text-background md:py-32">
      <ScrollBand top="Karriere" bottom="Jetzt bewerben" />
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-start gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <Reveal>
          <p className="max-w-xl text-2xl font-medium leading-snug md:text-3xl">
            Lust auf eine neue Aufgabe? Schicken Sie uns Ihren Lebenslauf – den Rest besprechen wir
            persönlich.
          </p>
        </Reveal>
        <motion.div whileHover={{ scale: 1.08, rotate: 8 }} whileTap={{ scale: 0.95 }} transition={spring}>
          <Link to="/karriere" aria-label="Zur Karriere-Seite">
            <Sticker text="Zur Karriere ✦ Zur Karriere ✦ Zur Karriere ✦">
              <ArrowUpRight className="size-12" strokeWidth={2.5} />
            </Sticker>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 0]);

  return (
    <section
      id="kontakt"
      ref={ref}
      className="relative overflow-hidden border-t-2 border-border bg-primary text-primary-foreground"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 py-32 text-center md:px-8 md:py-44">
        <SectionLabel index="04">Kontakt</SectionLabel>
        <motion.h2
          style={{ scale, rotate }}
          className="mt-8 text-[clamp(4rem,16vw,15rem)] font-extrabold leading-[0.88] tracking-[-0.05em]"
        >
          Reden <span className="font-display font-normal italic text-sun">wir.</span>
        </motion.h2>
        <Reveal className="mt-10 flex flex-col items-center">
          <p className="max-w-md text-xl text-primary-foreground/90">
            Schreiben Sie uns kurz, worum es geht. Wir melden uns persönlich bei Ihnen.
          </p>
          <Magnetic
            href={mailto}
            className={`${popButton} mt-10 bg-sun text-lg text-foreground md:px-10 md:py-5 md:text-2xl`}
          >
            {company.email}
            <ArrowUpRight className="size-6" />
          </Magnetic>
          <p className="mt-10 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/85">
            {company.street} · {company.city}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Statement />
        <Focus />
        <Process />
        <CareerTeaser />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
