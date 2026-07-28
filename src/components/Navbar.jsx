import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, UserRound, X } from "lucide-react";
import { contact, nav } from "../data/content.js";
import Button from "./ui/Button.jsx";
import Logo from "./ui/Logo.jsx";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(nav[0].href.slice(1));
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    /* Sections in document order — the nav lists them in a different order, so
       they can't just be read off the nav array. */
    const sections = [...new Set(nav.map((item) => item.href.slice(1)))]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .sort((a, b) => a.offsetTop - b.offsetTop);

    const sync = () => {
      setScrolled(window.scrollY > 8);
      if (!sections.length) return;

      /* Measure off the nav's own bottom edge rather than the header's height:
         once pinned, the top bar sits above the viewport and only the nav is
         actually covering content. The margin must clear `scroll-padding-top`
         (6rem), or clicking a link would leave the *previous* link highlighted
         — the target lands just below the nav, not under it. */
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 28;

      /* The last section is usually too short to ever cross the line, so claim
         it explicitly once the page bottoms out. */
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      const current = atBottom
        ? sections[sections.length - 1]
        : sections.reduce(
            (found, section) =>
              section.getBoundingClientRect().top <= line ? section : found,
            sections[0],
          );

      setActiveId(current.id);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  /* Pinning is handled by the parent <header> in App.jsx — sticky here would be
     confined to that header's box and scroll away with it. */
  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className={`border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-transparent shadow-card" : "border-line"
      }`}
    >
      <div className="shell flex items-center justify-between gap-4 py-3">
        {/* always present on mobile; on desktop it slides in once the top bar
            has scrolled away, so the sticky nav never loses its branding */}
        <div
          className={`shrink-0 overflow-hidden transition-all duration-300 ease-soft ${
            scrolled
              ? "max-w-[220px] opacity-100"
              : "max-w-[220px] opacity-100 lg:invisible lg:max-w-0 lg:opacity-0"
          }`}
        >
          <Logo />
        </div>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const on = item.href.slice(1) === activeId;

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative font-display text-[14px] font-medium transition-colors hover:text-brand ${
                    on ? "text-brand" : "text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-brand transition-all duration-300 ease-soft ${
                      on ? "w-4 opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            aria-label="Patient portal"
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <UserRound size={18} strokeWidth={1.8} />
          </a>

          {/* wrapped rather than given `hidden` directly — Button hardcodes
              `inline-flex`, which would win over a display utility passed in */}
          <div className="hidden sm:block">
            <Button href="#contact">Appointment</Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="shell flex flex-col py-2">
              {nav.map((item) => {
                const on = item.href.slice(1) === activeId;

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={on ? "page" : undefined}
                      className={`block border-b border-line/70 py-3.5 font-display text-[15px] font-medium last:border-0 hover:text-brand ${
                        on ? "text-brand" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="flex flex-wrap items-center gap-4 py-4">
                <div className="sm:hidden">
                  <Button href="#contact" onClick={() => setOpen(false)}>
                    Appointment
                  </Button>
                </div>
                <a
                  href={contact.emergency.href}
                  className="leading-tight"
                  onClick={() => setOpen(false)}
                >
                  <span className="block text-[11px] text-body">
                    {contact.emergency.label}
                  </span>
                  <span className="block font-display text-[15px] font-extrabold text-brand">
                    {contact.emergency.value}
                  </span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
