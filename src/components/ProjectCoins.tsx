import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionTitle } from "./common/SectionTitle";
import { Card } from "./common/Card";
import { Badge } from "./common/Badge";
import { Button } from "./common/Button";
import { projects, type Project } from "../data/projects";
import { Highlight } from "./common/Highlight";

const GitHubIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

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
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-[1.5px] border-card-border bg-sheet shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rule bg-sheet/95 px-6 py-5 backdrop-blur sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono-kicker">{project.code}</span>
              <span className="mono-meta">· {project.category}</span>
            </div>
            <h2 id="project-modal-title" className="mt-1.5 text-2xl text-ink sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-ink-3">{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rule text-ink-4 transition-colors hover:border-rule-strong hover:text-ink"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="space-y-7 px-6 py-6 sm:px-8">
          <div>
            <p className="mono-kicker mb-2 !text-ink-4">Overview</p>
            <p className="text-sm leading-relaxed text-ink-2 sm:text-base">
              <Highlight
                text={project.description}
                phrases={project.highlights}
                className="font-semibold text-ink"
              />
            </p>
          </div>

          <div>
            <p className="mono-kicker mb-3 !text-ink-4">Technology</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge key={tech} label={tech} variant="accent" />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-rule pt-6">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dossier-primary"
            >
              <GitHubIcon />
              View source on GitHub
            </a>
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="dossier-band">
      <div className="dossier-container">
        <SectionTitle
          chapter="Chapter 03 · Selected Works"
          title="Engineering Projects"
          subtitle="Version-control engines, local-model tooling and full-stack platforms, each built end to end."
        />

        {/* Featured */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Card
              key={project.id}
              delay={index * 0.05}
              featured={index === 0}
              onClick={() => setSelected(project)}
              ariaLabel={`Open details for ${project.title}`}
              className="h-full"
            >
              <div className="card-head">
                <span className="mono-kicker">{project.code}</span>
                <span className="mono-meta">{project.category}</span>
              </div>

              <h3 className="text-xl text-ink transition-colors group-hover:text-amber">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium leading-snug text-ink-3">{project.tagline}</p>
              <p className="mt-3 mb-5 line-clamp-3 text-sm leading-relaxed text-ink-4">
                <Highlight
                  text={project.description}
                  phrases={project.highlights}
                  className="font-semibold text-ink-2"
                />
              </p>

              <div className="card-foot">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <Badge key={tech} label={tech} />
                  ))}
                  {project.stack.length > 4 && (
                    <Badge label={`+${project.stack.length - 4}`} />
                  )}
                </div>
                <div className="card-link">
                  <span>Read project notes</span>
                  <span className="card-link-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional */}
        <div className="mt-16">
          <p className="rule-label mono-kicker !text-ink-4">Additional work</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project, index) => (
              <Card
                key={project.id}
                delay={index * 0.04}
                onClick={() => setSelected(project)}
                ariaLabel={`Open details for ${project.title}`}
                className="h-full !p-5"
              >
                <div className="card-head !mb-2">
                  <span className="mono-kicker !text-[0.66rem]">{project.code}</span>
                  <span className="mono-meta !text-[0.66rem]">{project.category}</span>
                </div>
                <h4 className="text-base text-ink transition-colors group-hover:text-amber">
                  {project.title}
                </h4>
                <p className="mt-1 mb-4 line-clamp-2 text-xs leading-relaxed text-ink-4">
                  {project.tagline}
                </p>
                <div className="card-foot !pt-3 flex flex-wrap gap-1">
                  {project.stack.slice(0, 2).map((tech) => (
                    <Badge key={tech} label={tech} size="sm" />
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
