import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/** Paper-style navigation that appears once the dark hero has scrolled away. */
export function StickyNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    // Cache the hero height: reading offsetHeight on every scroll forces sync layout.
    let threshold = 0;

    const onScroll = () => setVisible(window.scrollY > threshold);
    const measure = () => {
      const hero = document.getElementById("hero");
      threshold = hero ? hero.offsetHeight - 80 : window.innerHeight;
      onScroll();
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -64, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          aria-label="Section navigation"
          className="paper-nav fixed inset-x-0 top-0 z-50"
        >
          <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between gap-6 px-5 sm:px-6">
            <a href="#hero" className="group flex shrink-0 items-center gap-2.5">
              <img
                src="/assets/profile.jpg"
                alt=""
                className="h-8 w-8 rounded-full border border-rule object-cover object-top transition-transform duration-300 group-hover:scale-105 group-hover:border-card-top"
              />
              <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-amber">
                Anish Udasi
              </span>
            </a>

            <div className="flex items-center gap-1">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className="nav-link relative hidden rounded-md px-2 py-1.5 text-sm transition-colors sm:block lg:px-3"
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-md bg-sheet shadow-[0_0_0_1px_var(--color-rule),0_2px_6px_-2px_rgba(28,25,23,0.18)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      active === link.id ? "text-ink" : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </span>
                </a>
              ))}
              <a href="#contact" className="btn-dossier-primary !px-3.5 !py-1.5 !text-xs sm:!hidden">
                Contact
              </a>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

export default StickyNav;
