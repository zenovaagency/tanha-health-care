import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { features } from "../data/content.js";
import Reveal from "./ui/Reveal.jsx";

export default function FeatureCards() {
  /* the middle card carries the highlight at rest, as in the design, and the
     highlight follows the pointer once the visitor starts exploring */
  const [active, setActive] = useState(1);

  return (
    <section id="services" className="shell py-12 lg:pt-14 lg:pb-20">
      <div onMouseLeave={() => setActive(1)} className="grid gap-5 md:grid-cols-3">
        {features.map(({ icon: Icon, title, body, link }, i) => {
          const on = active === i;

          return (
            <Reveal
              key={title}
              delay={i * 0.09}
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
              className={`rounded-2xl p-7 transition-colors duration-300 ease-soft ${
                on ? "bg-mint" : "bg-mint-soft"
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid h-12 w-12 place-items-center rounded-full transition-colors duration-300 ${
                  on ? "bg-white text-brand" : "bg-brand/10 text-brand"
                }`}
              >
                <Icon size={22} strokeWidth={1.7} />
              </span>

              <h3 className="mt-5 text-[17px] font-bold tracking-[-0.01em]">{title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-body">{body}</p>

              <a
                href={link.href}
                className="group mt-5 inline-flex items-center gap-1.5 font-display text-[12.5px] font-semibold text-brand"
              >
                <span className="border-b border-brand/40 pb-0.5 transition-colors group-hover:border-brand">
                  {link.label}
                </span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
