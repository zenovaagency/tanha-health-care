import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarCheck, Clock } from "lucide-react";
import { doctors } from "../data/content.js";
import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const EASE = [0.22, 1, 0.36, 1];

export default function Doctors() {
  const [tab, setTab] = useState(doctors.tabs[0]);
  const reduce = useReducedMotion();

  const visible = useMemo(
    () =>
      tab === doctors.tabs[0]
        ? doctors.list
        : doctors.list.filter((d) => d.tab === tab),
    [tab],
  );

  return (
    <section id="doctors" className="shell pb-14 lg:pb-20">
      <SectionHeading
        kicker={doctors.kicker}
        lines={[doctors.title[0], `${doctors.title[1]} ${doctors.title[2]}`]}
        boldLines={[1]}
      />

      {/* ——— filter tabs ——— */}
      <Reveal
        role="tablist"
        aria-label="Filter doctors by specialty"
        className="no-scrollbar mt-7 flex justify-start gap-2 overflow-x-auto pb-1 md:justify-center"
      >
        {doctors.tabs.map((label) => {
          const on = tab === label;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(label)}
              className={`shrink-0 rounded-full px-4 py-2 font-display text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-300 ${
                on
                  ? "bg-brand text-white"
                  : "bg-mint-soft text-body hover:bg-mint hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </Reveal>

      {/* ——— grid ———
          The whole grid crossfades between filters. Animating individual cards
          out would need them pulled from grid flow, which overlaps them. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {visible.map((doc) => (
            <article
              key={doc.name}
              className="group overflow-hidden rounded-2xl bg-mint-soft p-3 transition-colors duration-300 hover:bg-mint"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={doc.image.src}
                  alt={doc.image.alt}
                  loading="lazy"
                  className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
                />
              </div>

              <div className="px-1.5 pt-4 pb-1.5">
                <h3 className="text-[14.5px] font-bold tracking-[-0.01em]">{doc.name}</h3>
                <p className="mt-1 text-[11.5px] text-body">
                  {doc.credentials} · {doc.specialty}
                </p>

                <div className="mt-3.5 flex items-center justify-between border-t border-line pt-3 text-[11px]">
                  <span className="flex items-center gap-1.5 text-body">
                    <Clock size={12} strokeWidth={2} aria-hidden="true" />
                    Availability
                  </span>
                  <a
                    href="#contact"
                    className="flex items-center gap-1.5 font-display font-semibold text-brand"
                  >
                    <CalendarCheck size={12} strokeWidth={2.2} aria-hidden="true" />
                    Book Today
                  </a>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>

      <Reveal className="mt-10 flex justify-center">
        <Button href={doctors.cta.href}>{doctors.cta.label}</Button>
      </Reveal>
    </section>
  );
}
