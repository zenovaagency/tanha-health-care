import { ArrowRight } from "lucide-react";
import { whyChooseUs } from "../data/content.js";
import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";

export default function WhyChooseUs() {
  const { kicker, title, body, image, badge, points, cta, link } = whyChooseUs;
  const BadgeIcon = badge.icon;

  return (
    <section className="shell pb-14 lg:pb-20">
      <div className="rounded-3xl bg-mint p-7 md:p-10 lg:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[54fr_46fr] lg:gap-14">
          {/* ——— copy ——— */}
          <Reveal>
            <p className="kicker flex items-center gap-2 text-brand">
              <span aria-hidden="true" className="h-px w-5 bg-current opacity-50" />
              {kicker}
            </p>

            {/* sized so "…Network With" holds its line rather than orphaning */}
            <h2 className="mt-3 text-[clamp(1.45rem,2.2vw,1.9rem)] leading-[1.22] font-extrabold tracking-[-0.025em]">
              {title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mt-4 max-w-[62ch] text-[13.5px] leading-relaxed text-body">{body}</p>

            <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {points.map(({ icon: Icon, title: t, body: b }) => (
                <div key={t} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand"
                  >
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-[13.5px] font-bold">{t}</h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-body">{b}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href={cta.href}>{cta.label}</Button>
              <a
                href={link.href}
                className="group inline-flex items-center gap-1.5 font-display text-[13px] font-semibold text-ink transition-colors hover:text-brand"
              >
                {link.label}
                <ArrowRight
                  size={14}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </Reveal>

          {/* ——— photograph + experience badge ——— */}
          <Reveal delay={0.12} className="relative">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/3.4] w-full object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5 rounded-2xl bg-brand px-5 py-4 text-white shadow-lift">
              <BadgeIcon size={18} strokeWidth={1.8} aria-hidden="true" className="opacity-80" />
              <p className="mt-1.5 font-display text-[26px] leading-none font-extrabold tracking-[-0.03em]">
                {badge.value}
              </p>
              <p className="font-display text-[15px] leading-tight font-bold">{badge.unit}</p>
              <p className="mt-0.5 text-[11px] text-white/75">{badge.label}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
