import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { contact, heroBadges, heroChecks, heroSlides } from "../data/content.js";
import Button from "./ui/Button.jsx";
import CheckItem from "./ui/CheckItem.jsx";

const EASE = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 7000;

/* staggered entrance for the copy column, replayed on every slide change */
const stack = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const lineMask = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
};

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = heroSlides[index];

  const go = useCallback(
    (step) => setIndex((i) => (i + step + heroSlides.length) % heroSlides.length),
    [],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reduce, go]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  /* the section fills exactly the viewport below the header, whose real height
     App.jsx measures and publishes as --header-h */
  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Welcome"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative flex min-h-[calc(100svh-var(--header-h,80px))] items-center overflow-hidden bg-[linear-gradient(155deg,#E7F4EF_0%,#F3FAF8_45%,#FFFFFF_100%)]"
    >
      {/* ——— drifting background ——— */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aurora-a absolute top-[-22%] right-[-12%] h-[85%] w-[58%] rounded-full bg-[radial-gradient(closest-side,rgb(15_140_139/0.20),transparent)] blur-3xl" />
        <div className="animate-aurora-b absolute bottom-[-28%] left-[-14%] h-[75%] w-[52%] rounded-full bg-[radial-gradient(closest-side,rgb(15_140_139/0.13),transparent)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#103B3D_1px,transparent_1px),linear-gradient(to_bottom,#103B3D_1px,transparent_1px)] bg-[size:74px_74px] opacity-[0.028] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <div className="shell relative grid w-full grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[44fr_56fr] lg:gap-10 lg:py-8">
        {/* ——— copy ——— */}
        <div aria-live="polite" className="order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              variants={reduce ? undefined : stack}
              initial={reduce ? false : "hidden"}
              animate="show"
              exit={reduce ? undefined : { opacity: 0, y: -14, transition: { duration: 0.3 } }}
            >
              <motion.p
                variants={rise}
                className="kicker flex items-center gap-2.5 text-brand"
              >
                <span aria-hidden="true" className="h-px w-7 bg-brand/60" />
                {slide.kicker}
              </motion.p>

              <h1 className="mt-4 text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-ink">
                {slide.titleLines.map((line) => (
                  <span
                    key={line}
                    className="-mb-[0.1em] block overflow-hidden pb-[0.1em]"
                  >
                    <motion.span variants={lineMask} className="block">
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                variants={rise}
                className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-body"
              >
                {slide.body}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <ul className="mt-7 grid max-w-lg grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {heroChecks.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href="#contact">Appointment</Button>
            <a href={contact.emergency.href} className="leading-tight">
              <span className="block text-[11.5px] text-body">
                {contact.emergency.label}
              </span>
              <span className="block font-display text-[19px] font-extrabold tracking-[-0.02em] text-brand">
                {contact.emergency.value}
              </span>
            </a>
          </div>

          {/* ——— slider controls ——— */}
          <div className="mt-9 flex items-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              className="group flex items-center gap-1.5 font-display text-[12.5px] font-semibold text-ink transition-colors hover:text-brand"
            >
              <ChevronLeft size={15} className="transition-transform group-hover:-translate-x-0.5" />
              Previous
            </button>
            <span aria-hidden="true" className="h-4 w-px bg-line" />
            <button
              type="button"
              onClick={() => go(1)}
              className="group flex items-center gap-1.5 font-display text-[12.5px] font-semibold text-ink transition-colors hover:text-brand"
            >
              Next
              <ChevronRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* progress bar — drains over the autoplay interval */}
            <span
              aria-hidden="true"
              className="ml-1 hidden h-[3px] w-20 overflow-hidden rounded-full bg-brand/15 sm:block"
            >
              {!reduce && (
                <motion.span
                  key={`${index}-${paused}`}
                  className="block h-full rounded-full bg-brand"
                  initial={{ width: "0%" }}
                  animate={{ width: paused ? "0%" : "100%" }}
                  transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                />
              )}
            </span>

            <span className="font-display text-[12px] tabular-nums text-body">
              {String(index + 1).padStart(2, "0")}
              <span className="opacity-50"> / {String(heroSlides.length).padStart(2, "0")}</span>
            </span>
          </div>
        </div>

        {/* ——— photograph on its leaf ——— */}
        <div className="relative order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[620px]">
            {/* tinted leaf peeking out past the square bottom-left corner */}
            <div
              aria-hidden="true"
              className="leaf-frame absolute top-12 right-16 -bottom-6 -left-6 bg-brand/15"
            />

            {/* hairline echo of the shape */}
            <div aria-hidden="true" className="leaf-frame absolute -inset-3 border border-brand/20" />

            {/* the frame's height follows the viewport so it can be large without
               pushing the CTA below the fold; --header-h comes from App.jsx */}
            <div className="leaf-frame relative aspect-[5/5] overflow-hidden shadow-[0_50px_95px_-45px_rgb(16_59_61/0.5)] sm:aspect-[5/5.2] lg:aspect-auto lg:h-[clamp(480px,calc(100svh-var(--header-h,80px)-9rem),680px)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="absolute inset-0"
                >
                  <img
                    src={slide.image.src}
                    alt={slide.image.alt}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="animate-ken-burns h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* keeps the white stat card legible over any slide */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(16_59_61/0.30),transparent_45%)]"
              />
            </div>

            {/* ——— floating stat cards, parked on the leaf's square-cornered
                 diagonal so they sit against straight edges ——— */}
            {heroBadges.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={label}
                initial={reduce ? false : { opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 + i * 0.15, ease: EASE }}
                className={`absolute z-10 ${
                  i === 0
                    ? "bottom-[13%] -left-1 sm:left-2 lg:-left-7"
                    : "top-[8%] -right-1 sm:right-2 lg:-right-6"
                }`}
              >
                <div className="animate-bob flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 shadow-card backdrop-blur">
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-display text-[16px] font-extrabold tracking-[-0.02em] text-ink">
                      {value}
                    </span>
                    <span className="block text-[11px] whitespace-nowrap text-body">{label}</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ——— scroll cue ——— */}
      {/* aligned to the shell's left edge rather than the section's centre, which
          the taller frame now occupies */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 hidden lg:block">
        <div className="shell">
          <a
            href="#about"
            aria-label="Scroll to content"
            className="pointer-events-auto inline-flex flex-col items-center gap-2"
          >
            <span className="text-[9px] tracking-[0.34em] text-body/70 uppercase">Scroll</span>
            <span
              aria-hidden="true"
              className="flex h-7 w-[18px] justify-center rounded-full border border-brand/35 pt-1.5"
            >
              <span className="animate-scroll-dot block h-1 w-1 rounded-full bg-brand" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
