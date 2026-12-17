import { createFileRoute } from "@tanstack/react-router";
import { company, mailto } from "@/components/site/company";
import { Reveal } from "@/components/site/motion";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – Die IT Jobs" },
      { name: "description", content: "Impressum und Kontaktdaten der IT-4-red. GmbH, Hamburg." },
      { property: "og:title", content: "Impressum – Die IT Jobs" },
      { property: "og:description", content: "Impressum und Kontaktdaten der IT-4-red. GmbH, Hamburg." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-40 md:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Rechtliches</p>
          <h1 className="mt-4 text-6xl font-extrabold tracking-[-0.04em] md:text-8xl">Impressum</h1>
        </Reveal>
        <Reveal delay={0.15} className="mt-16 grid gap-12 border-t-2 border-border pt-12 sm:grid-cols-2">
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Anbieter
            </h2>
            <address className="mt-4 text-lg not-italic leading-relaxed">
              {company.name}
              <br />
              {company.careOf}
              <br />
              {company.street}
              <br />
              {company.city}
              <br />
              {company.country}
            </address>
          </section>
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Kontakt
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              <a href={mailto} className="transition-colors hover:text-primary">
                {company.email}
              </a>
              <br />
              <a href={`https://${company.website}`} className="transition-colors hover:text-primary">
                {company.website}
              </a>
            </p>
          </section>
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Registereintrag
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              {company.court}
              <br />
              {company.register}
              <br />
              EUID: {company.euid}
            </p>
          </section>
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}
