export function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Proficiencies", href: "#skills" },
    { label: "Selected Works", href: "#projects" },
    { label: "Credentials", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const externalLinks = [
    { label: "GitHub", href: "https://github.com/Udasi05" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/anishudasi05/" },
    { label: "Email", href: "mailto:anishudasi14@gmail.com" },
  ];

  return (
    <footer
      data-burst-theme="dark"
      className="relative overflow-hidden bg-[#1C1917] text-[#D6D3D1] border-t border-[#292524] py-14 px-6 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d99b52, #2dd4bf, #a78bfa, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 h-72 w-72 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(45, 212, 191, 0.16), transparent 70%)",
          filter: "blur(48px)",
          animation: "float-aura 18s ease-in-out infinite",
        }}
      />
      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 items-start pb-10 border-b border-[#292524]">
          {/* Brand Colophon */}
          <div className="md:col-span-5 space-y-2">
            <h3
              className="text-2xl font-bold tracking-tight text-[#FAF8F5]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Anish Udasi
            </h3>
            <p className="text-xs font-mono text-[#B45309] tracking-wider uppercase">
              B.E. Computer Engineering • VESIT Mumbai
            </p>
            <p className="text-sm text-[#A8A29E] max-w-sm leading-relaxed pt-1">
              Building full-stack software architectures, systems-level engines, and offline-first local intelligence.
            </p>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-4 space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#78716C] block mb-2 font-semibold">
              Index
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group relative text-[#D6D3D1] transition-colors hover:text-[#FAF8F5]"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ background: "linear-gradient(90deg, #d99b52, #2dd4bf)" }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* External Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#78716C] block mb-2 font-semibold">
              Correspondence
            </span>
            <div className="flex flex-col gap-2 text-sm">
              {externalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="group flex items-center gap-1.5 text-[#D6D3D1] transition-colors hover:text-[#FAF8F5]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#78716C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D99B52]">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-8 flex justify-center text-xs font-mono text-[#78716C]">
          <p>© {currentYear} Anish Udasi • VESIT, Mumbai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
