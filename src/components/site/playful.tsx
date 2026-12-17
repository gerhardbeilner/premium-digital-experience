import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Shape that floats gently and can be picked up and thrown; it springs back. */
export function FloatingShape({
  children,
  className = "",
  delay = 0,
  amount = 18,
}: {
  children?: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute ${className}`}
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: 0, y: [0, -amount, 0] }}
      transition={{
        scale: { type: "spring", stiffness: 140, damping: 10, delay: 0.6 + delay },
        rotate: { type: "spring", stiffness: 140, damping: 10, delay: 0.6 + delay },
        y: { repeat: Infinity, duration: 4.5 + delay * 2, ease: "easeInOut", delay },
      }}
    >
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.6}
        whileHover={{ scale: 1.08, rotate: 6 }}
        whileDrag={{ scale: 1.15, rotate: -8 }}
        className="size-full cursor-grab active:cursor-grabbing"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Round sticker with text running around its edge. */
export function Sticker({ text, children }: { text: string; children: ReactNode }) {
  return (
    <span className="relative flex size-36 items-center justify-center rounded-full border border-border bg-sun text-foreground shadow-pop">
      <svg viewBox="0 0 100 100" className="sticker-spin absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id="sticker-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono text-[9px] font-medium uppercase" textLength="232">
          <textPath href="#sticker-circle">{text}</textPath>
        </text>
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

/** Two rows of giant words that slide in opposite directions while scrolling. */
export function ScrollBand({ top, bottom }: { top: string; bottom: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const rowClass =
    "whitespace-nowrap font-[family-name:var(--font-heading)] text-[clamp(3.5rem,11vw,10rem)] font-extrabold leading-none tracking-[-0.04em]";
  return (
    <div ref={ref} className="overflow-hidden py-6" aria-hidden="true">
      <motion.p style={{ x: left }} className={rowClass}>
        {Array.from({ length: 6 }, () => top).join(" ✦ ")}
      </motion.p>
      <motion.p style={{ x: right }} className={`${rowClass} mt-2 font-display font-normal italic`}>
        {Array.from({ length: 6 }, () => bottom).join(" ✦ ")}
      </motion.p>
    </div>
  );
}

export const popButton =
  "inline-flex items-center gap-2 rounded-md border border-border px-7 py-4 font-medium transition-shadow hover:shadow-pop";
