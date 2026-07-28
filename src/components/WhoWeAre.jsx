import { ArrowUpRight } from "lucide-react";
import { contact, whoWeAre } from "../data/content.js";
import Button from "./ui/Button.jsx";
import CheckItem from "./ui/CheckItem.jsx";
import Reveal from "./ui/Reveal.jsx";

export default function WhoWeAre() {
  const { kicker, title, body, image, checks, pillars } = whoWeAre;

  return (
    <section id="about" className="shell pb-14 lg:pb-20">
      <div className="grid items-stretch gap-6 lg:grid-cols-[38fr_62fr]">
        {/* ——— photograph — fixed ratio when stacked, matches the panel's
             height once the two sit side by side ——— */}
        <Reveal className="overflow-hidden rounded-2xl lg:h-full">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="aspect-[4/4.6] w-full object-cover lg:aspect-auto lg:h-full"
          />
        </Reveal>

        {/* ——— panel ——— */}
        <Reveal delay={0.1} className="rounded-2xl bg-mint p-7 md:p-10">
          <p className="kicker flex items-center gap-2 text-brand">
            <span aria-hidden="true" className="h-px w-5 bg-current opacity-50" />
            {kicker}
          </p>

          <h2 className="mt-3 text-[clamp(1.6rem,2.7vw,2.15rem)] leading-[1.2] font-extrabold tracking-[-0.025em]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p className="mt-4 max-w-[62ch] text-[13.5px] leading-relaxed text-body">{body}</p>

          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {checks.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title: t, body: b }) => (
              <div key={t} className="flex gap-3.5">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-brand"
                >
                  <Icon size={20} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold text-brand">{t}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-body">{b}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/70 pt-7">
            <Button href="#departments">Explore More</Button>

            <div className="leading-tight">
              <span className="block text-[11.5px] text-body">Need to come ASAP?</span>
              <a
                href="#contact"
                className="group inline-flex items-center gap-1 font-display text-[13px] font-semibold text-ink transition-colors hover:text-brand"
              >
                Book An Appointment
                <ArrowUpRight
                  size={13}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            <a href={contact.emergency.href} className="leading-tight">
              <span className="block text-[11.5px] text-body">{contact.emergency.label}</span>
              <span className="block font-display text-[17px] font-extrabold tracking-[-0.02em] text-brand">
                {contact.emergency.value}
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
