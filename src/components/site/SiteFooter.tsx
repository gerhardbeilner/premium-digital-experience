import { Link } from "@tanstack/react-router";
import { company, mailto } from "./company";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-[family-name:var(--font-heading)] text-3xl font-extrabold tracking-tight">
            Die <span className="text-sun">IT</span> Jobs
          </p>
          <p className="mt-4 max-w-xs text-sm text-background/70">
            IT-Fachkräfte und Unternehmen, die zueinander passen. Ein Angebot der {company.name}.
          </p>
        </div>
        <address className="text-sm not-italic leading-relaxed text-background/70">
          <span className="font-semibold text-background">{company.name}</span>
          <br />
          {company.careOf}
          <br />
          {company.street}
          <br />
          {company.city}
        </address>
        <div className="flex flex-col gap-2 text-sm text-background/70">
          <a href={mailto} className="transition-colors hover:text-sun">
            {company.email}
          </a>
          <a href={`https://${company.website}`} className="transition-colors hover:text-sun">
            {company.website}
          </a>
          <Link to="/karriere" className="transition-colors hover:text-sun">
            Karriere
          </Link>
          <Link to="/impressum" className="transition-colors hover:text-sun">
            Impressum
          </Link>
        </div>
      </div>
      <div className="border-t border-background/20">
        <p className="mx-auto max-w-7xl px-5 py-5 font-mono text-xs text-background/60 md:px-8">
          © 2026 {company.name} · {company.court} {company.register}
        </p>
      </div>
    </footer>
  );
}
