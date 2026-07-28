import { Check } from "lucide-react";

/** Teal tick + label — the checklist row used in the hero and the about panel. */
export default function CheckItem({ children, className = "" }) {
  return (
    <li className={`flex items-start gap-2.5 text-[13.5px] leading-snug text-body ${className}`}>
      <span
        aria-hidden="true"
        className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-brand/12 text-brand"
      >
        <Check size={11} strokeWidth={3.2} />
      </span>
      {children}
    </li>
  );
}
