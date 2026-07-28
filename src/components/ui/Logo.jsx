import { site } from "../../data/content.js";

/** Teal tile carrying a cross + pulse trace, beside the two-line wordmark. */
export default function Logo({ tone = "light", className = "" }) {
  const [first, second] = site.nameLines;

  return (
    <a
      href="#home"
      aria-label={`${site.name} — home`}
      className={`flex items-center gap-2.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_20px_-10px_rgb(15_140_139/0.9)]"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
          <path
            d="M13.4 5.5h5.2v7.9h7.9v5.2h-7.9v7.9h-5.2v-7.9H5.5v-5.2h7.9z"
            fill="currentColor"
            opacity="0.25"
          />
          <path
            d="M3.5 16h5.2l2.6-5.4 3.9 11.3 3.1-7 2 3.4h4.2"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="font-display text-[17px] leading-[1.05] font-extrabold tracking-[-0.02em]">
        <span className={`block ${tone === "dark" ? "text-white" : "text-ink"}`}>{first}</span>
        <span className="block text-brand">{second}</span>
      </span>
    </a>
  );
}
