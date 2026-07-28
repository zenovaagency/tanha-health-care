import { ArrowUpRight } from "lucide-react";

const VARIANTS = {
  primary:
    "bg-brand text-white hover:bg-brand-dark hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:shadow-none",
  outline:
    "border border-brand/30 text-brand hover:border-brand hover:bg-brand hover:text-white",
  light:
    "bg-white text-ink shadow-card hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0",
};

/**
 * The pill button used across the page. `withArrow` adds the small circular
 * arrow badge that sits inside every call-to-action in the design.
 */
export default function Button({
  as: Tag = "a",
  variant = "primary",
  withArrow = true,
  className = "",
  children,
  ...props
}) {
  return (
    <Tag
      className={`group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-display text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ease-soft ${
        withArrow ? "py-1.5 pr-6 pl-1.5" : "px-7 py-3.5"
      } ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {withArrow && (
        <span
          aria-hidden="true"
          className={`grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 ease-soft group-hover:rotate-45 ${
            variant === "primary" ? "bg-white/20" : "bg-brand/10"
          }`}
        >
          <ArrowUpRight size={16} strokeWidth={2.2} />
        </span>
      )}
      {children}
    </Tag>
  );
}
