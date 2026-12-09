import { motion } from "framer-motion";
import { SectionTitle } from "./common/SectionTitle";
import { Card } from "./common/Card";
import { CountUp } from "./common/CountUp";

const stats = [
  {
    value: 8.43,
    decimals: 2,
    pad: 0,
    suffix: "",
    label: "Academic CGPA",
    note: "B.E. Computer Engineering · VESIT",
    accent: "var(--color-card-top)",
  },
  {
    value: 9,
    decimals: 0,
    pad: 2,
    suffix: "",
    label: "Certifications & honours",
    note: "Fintech Track · CodeCell++ VESIT",
    accent: "var(--color-teal-soft)",
  },
  {
    value: 12,
    decimals: 0,
    pad: 0,
    suffix: "+",
    label: "Software systems built",
    note: "VCS engine, AI procurement, Kanban & trading",
    accent: "var(--color-violet-soft)",
  },
];

export function About() {
  return (
    <section id="about" className="dossier-band">
      <div className="dossier-container">
        <SectionTitle
          chapter="Chapter 01 · Profile"
          title="Computer Engineering & Systems Architecture"
          subtitle="Undergraduate engineer focused on full-stack architecture, engine internals, and applied machine learning."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center sm:items-start lg:col-span-4"
          >
            <motion.div
              whileHover={{ y: -4, rotate: -1 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="profile-dossier-frame transition-shadow duration-300 hover:shadow-[0_2px_4px_rgba(28,25,23,0.05),0_22px_44px_-24px_rgba(28,25,23,0.45)]"
            >
              <img
                src="/assets/profile.jpg"
                alt="Portrait of Anish Udasi"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/assets/anish-suit.jpg";
                }}
              />
            </motion.div>

            <div className="mt-5 w-full max-w-[320px]">
              <p className="mono-kicker">Candidate</p>
              <h3 className="mt-1 text-xl text-ink">Anish Udasi</h3>
              <p className="mt-1 text-sm text-ink-3">
                VESIT, Mumbai · B.E. Computer Engineering (2023 – 2027) · CGPA 8.43
              </p>
            </div>
          </motion.aside>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="space-y-5 text-base leading-relaxed text-ink-2 sm:text-[1.06rem]">
              <p>
                It started with video games. Not just playing them, but pausing to wonder how they
                are actually built under the hood.
              </p>
              <p>
                That curiosity turned into a habit I still work by. Don&apos;t just use a tool.
                Understand how it works, <strong className="text-ink">build it from scratch</strong>,
                and <strong className="text-ink">ship something real</strong>.
              </p>
              <p>
                My biggest edge is <strong className="text-ink">adaptability and follow-through</strong>
                .{" "}Even when a problem demands a stack or domain outside my comfort zone, I learn
                fast, get the work done, and carry those lessons into every project after it.
              </p>
              <p>
                Frameworks stay transparent to me rather than magical. In{" "}
                <strong className="text-ink">ProjectDivide</strong> I built a{" "}
                <strong className="text-ink">Spring Boot and MySQL</strong> sprint platform with{" "}
                <strong className="text-ink">23 REST endpoints</strong>, personal and team Kanban
                swimlanes driven by HTML5 drag and drop, and a{" "}
                <strong className="text-ink">zero-dependency SVG analytics dashboard</strong>.
              </p>
            </div>

            <div className="callout mt-8">
              <p className="mono-kicker mb-1.5">Engineering focus</p>
              <p className="text-sm leading-relaxed text-ink-3">
                Full-stack architecture (React, Next.js, Spring Boot, Node.js, FastAPI), RBAC
                security, Hybrid RAG search, and systems programming.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Metrics */}
        <div className="mt-14 grid gap-5 border-t border-rule pt-10 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <Card key={stat.label} delay={index * 0.08} hover={false}>
              <span
                className="mb-3 block h-[3px] w-9 rounded-full"
                style={{ background: stat.accent, opacity: 0.8 }}
                aria-hidden="true"
              />
              <p className="font-display text-4xl font-semibold leading-none text-ink tabular-nums">
                <CountUp
                  value={stat.value}
                  decimals={stat.decimals}
                  pad={stat.pad}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-3 text-sm font-medium text-ink">{stat.label}</p>
              <p className="mono-meta mt-1">{stat.note}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
