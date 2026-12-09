import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionTitleProps {
  chapter?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export function SectionTitle({
  chapter,
  title,
  subtitle,
  align = "left",
  children,
}: SectionTitleProps) {
  const isCenter = align === "center";

  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-12 max-w-3xl ${isCenter ? "mx-auto text-center" : ""}`}
    >
      {chapter && <p className="mono-kicker mb-3">{chapter}</p>}

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] tracking-tight text-ink">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink-3">{subtitle}</p>
      )}

      {children}
    </motion.header>
  );
}
