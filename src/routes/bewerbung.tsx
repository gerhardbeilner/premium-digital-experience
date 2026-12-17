import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { RisingWords } from "@/components/site/motion";
import { company } from "@/components/site/company";
import { submitApplication } from "@/lib/application.functions";
import { CV_LIMIT } from "@/lib/application";

export const Route = createFileRoute("/bewerbung")({
  head: () => ({ meta: [
    { title: "Bewerbungsformular – Die IT Jobs" },
    { name: "description", content: "Bewerben Sie sich direkt bei Die IT Jobs. Wunschrolle nennen und optional Ihren Lebenslauf als PDF hinzufügen." },
    { property: "og:title", content: "Bewerbungsformular – Die IT Jobs" },
    { property: "og:description", content: "Ihre nächste IT-Aufgabe beginnt mit Ihrer Bewerbung." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Bewerbung,
});

const inputClass = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-hidden focus:ring-2 focus:ring-primary";

function Bewerbung() {
  const [fileError, setFileError] = useState("");
  const save = useServerFn(submitApplication);
  const mutation = useMutation({ mutationFn: save });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const cv = data.get("cv");
    if (cv instanceof File && cv.size > 0 && (cv.size > CV_LIMIT || cv.type !== "application/pdf")) {
      setFileError("Bitte wählen Sie eine PDF-Datei mit höchstens 5 MB.");
      return;
    }
    setFileError("");
    mutation.mutate({ data });
  }
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-8 md:pt-40">
        <Link to="/karriere" className="text-sm text-muted-foreground underline underline-offset-4">Zur Karriere-Seite</Link>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Ihre Bewerbung</p>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl"><RisingWords text="Ihr nächster Schritt." /></h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">Erzählen Sie uns, welche IT-Aufgabe Sie suchen. Ihren Lebenslauf können Sie direkt als PDF beifügen.</p>
            <p className="mt-6 text-sm text-muted-foreground">Mit * gekennzeichnete Angaben sind erforderlich.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-pop md:p-10">
            {mutation.data?.ok ? (
              <div role="status" className="py-12">
                <CheckCircle2 className="size-12 text-primary" />
                <h2 className="mt-6 text-3xl font-bold">Vielen Dank für Ihre Bewerbung.</h2>
                <p className="mt-4 text-muted-foreground">Ihre Angaben und beigefügten Unterlagen wurden gespeichert.</p>
                <Link to="/karriere" className="mt-8 inline-flex items-center gap-2 font-semibold underline underline-offset-4">Zur Karriere-Seite <ArrowUpRight className="size-4" /></Link>
              </div>
            ) : (
              <form onSubmit={submit} aria-label="Bewerbungsformular" className="space-y-6">
                <label className="block text-sm font-semibold" htmlFor="name">Name *<input id="name" name="name" autoComplete="name" required minLength={2} maxLength={150} className={inputClass} /></label>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block text-sm font-semibold" htmlFor="email">E-Mail *<input id="email" name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} /></label>
                  <label className="block text-sm font-semibold" htmlFor="phone">Telefon (optional)<input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={50} className={inputClass} /></label>
                </div>
                <label className="block text-sm font-semibold" htmlFor="desired-role">Wunschrolle *<input id="desired-role" name="desired_role" required minLength={2} maxLength={200} placeholder="Zum Beispiel Softwareentwicklung" className={inputClass} /></label>
                <label className="block text-sm font-semibold" htmlFor="message">Ihre Nachricht (optional)<textarea id="message" name="message" rows={4} maxLength={5000} placeholder="Schwerpunkte, Starttermin oder Remote-Wunsch" className={`${inputClass} resize-y`} /></label>
                <div>
                  <label className="block text-sm font-semibold" htmlFor="cv">Lebenslauf (optional)</label>
                  <input id="cv" name="cv" type="file" accept="application/pdf,.pdf" aria-describedby="cv-help" className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-foreground`} />
                  <p id="cv-help" className="mt-2 text-xs text-muted-foreground">PDF, höchstens 5 MB. Die Datei ist nicht öffentlich zugänglich.</p>
                </div>
                <div className="hidden" aria-hidden="true"><label htmlFor="website">Webseite</label><input id="website" name="trap" tabIndex={-1} autoComplete="off" /></div>
                <p className="text-xs leading-relaxed text-muted-foreground">Mit dem Absenden übermitteln Sie Ihre Angaben und gegebenenfalls Ihren Lebenslauf zur Bearbeitung Ihrer Bewerbung an {company.name}. Bitte senden Sie keine unnötigen sensiblen Angaben.</p>
                {(fileError || mutation.isError || mutation.data?.ok === false) && <p role="alert" className="rounded-lg border border-border p-3 text-sm">{fileError || mutation.data?.message || "Die Bewerbung konnte nicht übermittelt werden. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut."}</p>}
                <button type="submit" disabled={mutation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">{mutation.isPending ? "Bewerbung wird gesendet …" : "Bewerbung absenden"}<ArrowUpRight className="size-5" /></button>
              </form>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
