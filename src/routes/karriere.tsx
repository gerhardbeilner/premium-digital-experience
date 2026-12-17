import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { applyMailto, company } from "@/components/site/company";
import { Magnetic, Reveal, RisingWords } from "@/components/site/motion";
import { FloatingShape, popButton } from "@/components/site/playful";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/karriere")({
  head: () => ({
    meta: [
      { title: "Karriere – Die IT Jobs" },
      {
        name: "description",
        content:
          "Jetzt bei Die IT Jobs bewerben: Lebenslauf schicken, persönlich kennenlernen, passende IT-Stelle finden.",
      },
      { property: "og:title", content: "Karriere – Die IT Jobs" },
      {
        property: "og:description",
        content: "Lebenslauf schicken, persönlich kennenlernen, passende IT-Stelle finden.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Karriere,
});

const spring = { type: "spring", stiffness: 160, damping: 12 } as const;

const steps = [
  {
    title: "Bewerbung schicken",
    text: "Ein Lebenslauf und zwei Sätze zu Ihrer Wunschrolle genügen. Ein Anschreiben brauchen wir nicht.",
    card: "bg-sun",
    tilt: "md:-rotate-2",
  },
  {
    title: "Kennenlernen",
    text: "Wir melden uns persönlich und sprechen über Können, Ziele und was Ihnen im Job wichtig ist.",
    card: "bg-candy",
    tilt: "md:rotate-1",
  },
  {
    title: "Passende Stelle",
    text: "Wir schlagen Ihnen Stellen vor, die wirklich passen, und begleiten Sie bis zum Vertrag.",
    card: "bg-mint",
    tilt: "md:-rotate-1",
  },
];

const wishes = [
  "Lebenslauf (PDF)",
  "Wunschrolle und Schwerpunkte",
  "Frühester Starttermin",
  "Ort oder Remote-Wunsch",
];

function Karriere() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <main>
        <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-40 md:px-8 md:pt-48">
          <FloatingShape className="right-[6%] top-36 hidden size-28 lg:block">
            <div className="size-full rounded-full border-2 border-foreground bg-sky shadow-pop" />
          </FloatingShape>
          <FloatingShape className="right-[22%] top-64 hidden size-16 lg:block" delay={0.4}>
            <Star className="size-full fill-sun stroke-foreground stroke-[1.5]" />
          </FloatingShape>
          <p className="inline-flex -rotate-2 rounded-full border-2 border-foreground bg-card px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.18em]">
            Karriere
          </p>
          <h1 className="mt-8 max-w-5xl text-[clamp(3rem,9.5vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            <RisingWords text="Ihr nächster IT-Job" delay={0.15} />
            <RisingWords
              text="wartet schon."
              delay={0.45}
              className="font-display font-normal italic tracking-[-0.02em] text-primary"
            />
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
              Bewerben Sie sich einmal bei uns – wir suchen die Stelle, die zu Ihnen passt.
              Unkompliziert und persönlich.
            </p>
            <Magnetic href={applyMailto} className={`${popButton} bg-primary text-primary-foreground`}>
              Jetzt per E-Mail bewerben
              <ArrowUpRight className="size-5" />
            </Magnetic>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
          <Reveal>
            <h2 className="text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
              So läuft Ihre Bewerbung
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12}>
                <motion.li
                  whileHover={{ y: -10, rotate: 0 }}
                  transition={spring}
                  className={`h-full list-none rounded-[2rem] border-2 border-foreground p-8 shadow-pop ${step.card} ${step.tilt}`}
                >
                  <span className="flex size-12 items-center justify-center rounded-full border-2 border-foreground bg-card font-mono text-lg font-medium">
                    {i + 1}
                  </span>
                  <h3 className="mt-8 text-3xl font-extrabold tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-foreground/80">{step.text}</p>
                </motion.li>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="border-t-2 border-border bg-foreground text-background">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 md:grid-cols-2 md:px-8 md:py-36">
            <Reveal>
              <h2 className="text-5xl font-extrabold leading-[1] tracking-[-0.04em] md:text-7xl">
                Das hilft uns <span className="font-display font-normal italic text-sun">weiter.</span>
              </h2>
              <p className="mt-6 max-w-md text-lg text-background/75">
                Schicken Sie Ihre Unterlagen an {company.email}. Wir behandeln sie vertraulich.
              </p>
              <Magnetic href={applyMailto} className={`${popButton} mt-10 border-background bg-sun text-foreground`}>
                {company.email}
                <ArrowUpRight className="size-5" />
              </Magnetic>
            </Reveal>
            <ul className="space-y-4">
              {wishes.map((wish, i) => (
                <motion.li
                  key={wish}
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ ...spring, delay: i * 0.08 }}
                  className="flex items-center gap-5 rounded-2xl border-2 border-background/30 px-6 py-5 text-xl font-semibold md:text-2xl"
                >
                  <span className="font-mono text-sm text-sun">0{i + 1}</span>
                  {wish}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
