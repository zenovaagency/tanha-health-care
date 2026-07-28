import { useState } from "react";
import { gallery } from "../data/content.js";
import Reveal from "./ui/Reveal.jsx";

export default function Gallery() {
  /* the middle panel sits open at rest; hover or keyboard focus moves it */
  const [active, setActive] = useState(2);

  return (
    <section id="gallery" className="bg-night pt-14 pb-16 lg:pt-20 lg:pb-20">
      <div className="shell">
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="text-[clamp(1.5rem,2.6vw,2.05rem)] leading-[1.25] font-medium text-white">
            {gallery.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        {/* desktop — expanding accordion */}
        <Reveal
          delay={0.1}
          onMouseLeave={() => setActive(2)}
          className="mt-10 hidden gap-3 md:flex md:h-[290px]"
        >
          {gallery.panels.map((panel, i) => {
            const on = active === i;

            return (
              <button
                key={panel.label}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={panel.label}
                className="relative overflow-hidden rounded-2xl transition-[flex-grow] duration-500 ease-soft"
                style={{ flexGrow: on ? 3.2 : 1, flexBasis: 0 }}
              >
                <img
                  src={panel.image.src}
                  alt={panel.image.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(to_top,rgb(12_46_51/0.92),transparent)]"
                />
                <span
                  className={`absolute bottom-4 left-4 font-display text-[12.5px] font-semibold whitespace-nowrap text-white transition-opacity duration-300 ${
                    on ? "opacity-100" : "opacity-0 md:opacity-100"
                  }`}
                >
                  {panel.label}
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* mobile — snap scroller */}
        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto md:hidden">
          {gallery.panels.map((panel) => (
            <figure
              key={panel.label}
              className="relative h-[210px] w-[74%] shrink-0 snap-start overflow-hidden rounded-2xl"
            >
              <img
                src={panel.image.src}
                alt={panel.image.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(to_top,rgb(12_46_51/0.92),transparent)]"
              />
              <figcaption className="absolute bottom-4 left-4 font-display text-[12.5px] font-semibold text-white">
                {panel.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
