import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { departments } from "../data/content.js";
import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

export default function Departments() {
  /* the first tile ships highlighted, as in the design; hovering moves it */
  const [active, setActive] = useState(0);

  return (
    <section id="departments" className="shell pb-14 lg:pb-20">
      <SectionHeading
        kicker={departments.kicker}
        lines={departments.title}
        boldLines={[1]}
      />

      <div
        onMouseLeave={() => setActive(0)}
        className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {departments.items.map(({ icon: Icon, name, body }, i) => {
          const on = active === i;

          return (
            <Reveal
              key={name}
              delay={(i % 4) * 0.07}
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
              className={`rounded-2xl p-6 transition-colors duration-300 ease-soft ${
                on ? "bg-brand" : "bg-mint-soft"
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid h-12 w-12 place-items-center rounded-full transition-colors duration-300 ${
                  on ? "bg-white/15 text-white" : "bg-white text-brand"
                }`}
              >
                <Icon size={22} strokeWidth={1.7} />
              </span>

              <h3
                className={`mt-5 text-[15px] font-bold tracking-[-0.01em] transition-colors duration-300 ${
                  on ? "text-white" : "text-ink"
                }`}
              >
                {name}
              </h3>

              <p
                className={`mt-2 text-[12.5px] leading-relaxed transition-colors duration-300 ${
                  on ? "text-white/75" : "text-body"
                }`}
              >
                {body}
              </p>

              <a
                href="#contact"
                className={`group mt-4 inline-flex items-center gap-1.5 font-display text-[12px] font-semibold transition-colors duration-300 ${
                  on ? "text-white" : "text-brand"
                }`}
              >
                Read More
                <ArrowRight
                  size={13}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <Button href={departments.cta.href}>{departments.cta.label}</Button>
      </Reveal>
    </section>
  );
}
