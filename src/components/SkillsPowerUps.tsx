import { motion } from "framer-motion";
import { SectionTitle } from "./common/SectionTitle";
import { Card } from "./common/Card";
import { Badge } from "./common/Badge";
import { skillCategories } from "../data/skills";

const standards = [
  {
    label: "Code standards",
    body: "Strong typing with TypeScript and Java, with clear API boundaries that stay predictable across services.",
  },
  {
    label: "Privacy first",
    body: "Privacy-conscious design that keeps data local wherever the product allows it.",
  },
  {
    label: "Outside of code",
    body: "Reading real-life and motivational stories, gaming, and exploring new places, always curious about how people, places and systems work.",
  },
];

export function Skills() {
  return (
    <section id="skills" className="dossier-band-alt">
      <div className="dossier-container">
        <SectionTitle
          chapter="Chapter 02 · Proficiencies"
          title="Technical Disciplines & Stack"
          subtitle="Languages, backend systems and machine-learning tools used across coursework, hackathons and client work."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, index) => (
            <Card key={cat.category} delay={index * 0.05} hover={false} className="h-full">
              <div className="card-head">
                <span className="mono-kicker">{cat.code}</span>
                <span className="mono-meta">{cat.skills.length} tools</span>
              </div>

              <h3 className="text-lg text-ink">{cat.category}</h3>
              <p className="mt-1.5 mb-5 text-sm leading-relaxed text-ink-4">{cat.description}</p>

              <motion.div
                className="card-foot flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}
              >
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill.name}
                    variants={{
                      hidden: { opacity: 0, y: 8, scale: 0.94 },
                      show: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: { duration: 0.3, ease: "easeOut" },
                      },
                    }}
                  >
                    <Badge
                      label={skill.name}
                      variant={skill.highlight ? "accent" : "default"}
                    />
                  </motion.span>
                ))}
              </motion.div>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {standards.map((item, index) => (
            <Card key={item.label} delay={index * 0.05} hover={false} className="h-full">
              <p className="mono-kicker mb-1.5">{item.label}</p>
              <p className="text-sm leading-relaxed text-ink-2">{item.body}</p>
            </Card>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mono-meta !text-[0.68rem]">Key</span>
          <Badge label="Primary tool" variant="accent" size="sm" />
          <Badge label="Working knowledge" size="sm" />
        </div>
      </div>
    </section>
  );
}

export default Skills;
