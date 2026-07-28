import Reveal from "./Reveal.jsx";

/**
 * Kicker + two-tone heading. Lines flagged in `boldLines` render in the heavier
 * weight the design uses to emphasise the second half of each title.
 */
export default function SectionHeading({
  kicker,
  lines,
  boldLines = [],
  align = "center",
  tone = "light",
  className = "",
}) {
  const centred = align === "center";

  return (
    <Reveal
      className={`${centred ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}
    >
      {kicker && (
        <p
          className={`kicker flex items-center gap-2 ${
            tone === "dark" ? "text-white/60" : "text-brand"
          } ${centred ? "justify-center" : ""}`}
        >
          <span aria-hidden="true" className="h-px w-5 bg-current opacity-50" />
          {kicker}
        </p>
      )}

      <h2
        className={`mt-3 text-[clamp(1.65rem,3vw,2.4rem)] leading-[1.22] font-medium tracking-[-0.015em] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {lines.map((line, i) => (
          <span
            key={line}
            className={`block ${boldLines.includes(i) ? "font-extrabold" : ""}`}
          >
            {line}
          </span>
        ))}
      </h2>
    </Reveal>
  );
}
