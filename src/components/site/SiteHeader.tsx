import { Link } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const nav = [
  { hash: "leistungen", label: "Leistungen" },
  { hash: "schwerpunkte", label: "Schwerpunkte" },
  { hash: "ablauf", label: "Ablauf" },
  { hash: "kontakt", label: "Kontakt" },
] as const;

export function Logo() {
  return (
    <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-heading)] text-xl font-extrabold tracking-tight">
      Die
      <span className="inline-block -rotate-6 rounded-lg border-2 border-foreground bg-primary px-1.5 text-primary-foreground">
        IT
      </span>
      Jobs
    </span>
  );
}

export function SiteHeader() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className="fixed inset-x-0 top-0 z-50 border-b-2 border-border bg-background/85 text-foreground backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" aria-label="Die IT Jobs Startseite">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="group relative text-sm font-medium"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
          <Link to="/karriere" className="group relative text-sm font-medium">
            Karriere
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </nav>
        <Link
          to="/karriere"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-foreground bg-sun px-4 py-1.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 hover:-rotate-2"
        >
          Jetzt bewerben
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 -bottom-1 h-1 origin-left bg-primary"
      />
    </motion.header>
  );
}
