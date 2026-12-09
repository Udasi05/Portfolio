import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionTitle } from "./common/SectionTitle";
import { Card } from "./common/Card";
import { Button } from "./common/Button";
import { education } from "../data/education";
import { certifications, type Certification } from "../data/certifications";

type FilterTab = "all" | "hackathon" | "certification";

const TYPE_LABEL: Record<Certification["type"], string> = {
  hackathon: "Hackathon",
  certification: "Certification",
  competition: "Competition",
};

const TYPE_TINT: Record<Certification["type"], string> = {
  hackathon: "badge-rose",
  certification: "badge-teal",
  competition: "badge-violet",
};

function isImageFile(path: string): boolean {
  return /\.(png|jpe?g|webp)$/i.test(path);
}

function CertificateModal({
  cert,
  onClose,
}: {
  cert: Certification;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const isImage = isImageFile(cert.file);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/55 p-4 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border-[1.5px] border-card-border bg-sheet shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rule bg-sheet/95 px-6 py-5 backdrop-blur sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`badge-dossier ${TYPE_TINT[cert.type]}`}>
                {TYPE_LABEL[cert.type]}
              </span>
              <span className="mono-meta">· {cert.date}</span>
              {cert.highlight && (
                <span className="badge-dossier badge-dossier-accent">{cert.highlight}</span>
              )}
            </div>
            <h2
              id="certificate-modal-title"
              className="mt-1.5 text-xl text-ink sm:text-2xl"
            >
              {cert.title}
            </h2>
            <p className="mt-1 text-sm text-ink-3">
              {cert.issuer}
              {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close certificate preview"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rule text-ink-4 transition-colors hover:border-rule-strong hover:text-ink"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 px-6 py-6 sm:px-8">
          {isImage ? (
            <div className="overflow-hidden rounded-xl border border-rule bg-paper p-2">
              <img
                src={cert.file}
                alt={cert.title}
                className="mx-auto max-h-[62vh] w-auto rounded-lg object-contain"
              />
            </div>
          ) : (
            <iframe
              title={cert.title}
              src={cert.file}
              className="h-[62vh] w-full rounded-xl border border-rule bg-paper"
            />
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-5">
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dossier-primary"
            >
              Open file in new tab ↗
            </a>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dossier-secondary"
              >
                Verify online ↗
              </a>
            )}
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function EducationCertifications() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [selected, setSelected] = useState<Certification | null>(null);

  const timeline = [...education].sort((a, b) => b.level - a.level);

  const hackathonCount = certifications.filter((c) => c.type === "hackathon").length;
  const certCount = certifications.length - hackathonCount;

  const filtered = certifications.filter((c) => {
    if (filter === "all") return true;
    if (filter === "hackathon") return c.type === "hackathon";
    return c.type === "certification" || c.type === "competition";
  });

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: `All (${certifications.length})` },
    { id: "hackathon", label: `Hackathons (${hackathonCount})` },
    { id: "certification", label: `Certifications (${certCount})` },
  ];

  return (
    <section id="education" className="dossier-band-alt">
      <div className="dossier-container">
        <SectionTitle
          chapter="Chapter 04 · Record"
          title="Education & Certifications"
          subtitle="Academic progression at VESIT Mumbai, verified technical certifications, and national hackathon honours."
        />

        {/* Academic timeline */}
        <div>
          <p className="rule-label mono-kicker">Academic timeline</p>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 h-[2px] w-full origin-left rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--color-card-top), var(--color-teal-soft) 55%, var(--color-violet-soft))",
              opacity: 0.55,
            }}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {timeline.map((edu, index) => {
              const current = edu.status === "in-progress";
              return (
                <Card
                  key={edu.id}
                  featured={current}
                  delay={index * 0.06}
                  hover={false}
                  className="h-full !p-5"
                >
                  <div className="card-head !mb-2 flex-wrap">
                    <span className="mono-meta">{edu.years}</span>
                    {edu.score && (
                      <span
                        className={`badge-dossier ${current ? "badge-dossier-accent" : ""}`}
                      >
                        {edu.score}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg text-ink">{edu.degree}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-ink-3">{edu.institution}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Achievements, hackathons & certifications */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="mono-kicker !text-slate">
              Achievements, hackathons &amp; certifications
            </p>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-card-border bg-paper p-1"
              role="tablist"
              aria-label="Filter credentials"
            >
              {tabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className="relative cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors"
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        className="absolute inset-0 rounded-md bg-sheet shadow-[0_0_0_1px_var(--color-rule),0_2px_6px_-2px_rgba(28,25,23,0.16)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className={`relative z-10 ${active ? "text-ink" : "text-ink-3 hover:text-ink"}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert, index) => (
              <Card
                key={cert.id}
                delay={index * 0.04}
                onClick={() => setSelected(cert)}
                ariaLabel={`Open certificate preview for ${cert.title}`}
                className="h-full !p-5"
              >
                <div className="card-head !mb-2.5">
                  <span className={`badge-dossier badge-dossier-sm ${TYPE_TINT[cert.type]}`}>
                    {TYPE_LABEL[cert.type]}
                  </span>
                  <span className="mono-meta !text-[0.68rem]">{cert.date}</span>
                </div>

                {cert.highlight && (
                  <div className="mb-2.5">
                    <span className="badge-dossier badge-dossier-accent">
                      {cert.highlight}
                    </span>
                  </div>
                )}

                <h4 className="text-base leading-snug text-ink transition-colors group-hover:text-amber">
                  {cert.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-3">{cert.issuer}</p>

                {cert.credentialId && (
                  <p className="mono-meta mt-2 truncate" title={`ID: ${cert.credentialId}`}>
                    ID: {cert.credentialId}
                  </p>
                )}

                <div className="card-foot !pt-3 mt-4 flex items-center justify-between gap-3">
                  <span className="card-link min-w-0 justify-start gap-1.5">
                    <span>View certificate</span>
                    <span className="card-link-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-[0.72rem] text-ink-3 underline decoration-rule-strong underline-offset-4 transition-colors hover:text-amber"
                    >
                      Verify ↗
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <CertificateModal cert={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

export default EducationCertifications;
