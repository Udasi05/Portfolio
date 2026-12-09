import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SectionTitle } from "./common/SectionTitle";

interface Channel {
  label: string;
  value: string;
  href: string;
  action: string;
  icon: ReactNode;
  download?: boolean;
}

const icon = "h-[18px] w-[18px]";

/** Per-channel accent tint for the icon tile. */
const channelTints = ["tint-amber", "tint-sky", "tint-violet", "tint-teal"];

const channels: Channel[] = [
  {
    label: "Email",
    value: "anishudasi14@gmail.com",
    href: "mailto:anishudasi14@gmail.com",
    action: "Send an email",
    icon: (
      <svg className={icon} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "in/anishudasi05",
    href: "https://www.linkedin.com/in/anishudasi05/",
    action: "View profile",
    icon: (
      <svg className={icon} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.13 2.07 2.07 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/Udasi05",
    href: "https://github.com/Udasi05",
    action: "Browse repositories",
    icon: (
      <svg className={icon} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "Résumé",
    value: "Resume_Anish_Udasi.pdf",
    href: "/assets/Resume_Anish_Udasi.pdf",
    action: "Download PDF",
    download: true,
    icon: (
      <svg className={icon} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" className="dossier-band">
      <div className="dossier-container">
        <SectionTitle
          chapter="Chapter 05 · Correspondence"
          title="Start a Conversation"
          subtitle="Open to software engineering roles, internships and technical collaborations."
        />

        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          {/* Invitation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="card-dossier card-dossier-featured p-7 sm:p-9 lg:col-span-7"
          >
            <p className="mono-kicker">Roles & opportunities</p>
            <h3 className="mt-3 text-2xl leading-snug text-ink sm:text-3xl">
              Looking for teams that build durable, well-made software.
            </h3>
            <p className="mt-4 mb-6 text-sm leading-relaxed text-ink-3 sm:text-base">
              I&apos;m interested in software engineering, backend architecture, and applied AI
              systems.
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-ink-3">
              <span>Mumbai, India</span>
              <span aria-hidden="true">·</span>
              <a
                href="tel:+919322398424"
                className="transition-colors hover:text-amber"
              >
                +91 93223 98424
              </a>
            </div>

            <div className="card-foot !pt-6 flex flex-wrap gap-3">
              <a href="mailto:anishudasi14@gmail.com" className="btn-dossier-primary">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Write to me
              </a>
              <a href="/assets/Resume_Anish_Udasi.pdf" download className="btn-dossier-secondary">
                Download résumé
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </motion.div>

          {/* Channels */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {channels.map((c, index) => {
              const external = c.href.startsWith("http");
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  download={c.download || undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileTap={{ scale: 0.99 }}
                  className={`card-dossier card-dossier-interactive group p-5 ${channelTints[index % channelTints.length]}`}
                >
                  <span className="icon-tile">{c.icon}</span>
                  <h4 className="mt-4 text-base text-ink transition-colors group-hover:text-amber">
                    {c.label}
                  </h4>
                  <p className="mono-meta mt-0.5 mb-4 break-all">{c.value}</p>
                  <span className="card-foot !pt-3 card-link">
                    <span>{c.action}</span>
                    <span className="card-link-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
