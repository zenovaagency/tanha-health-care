import { Mail, MapPin, PhoneCall } from "lucide-react";
import { contact } from "../data/content.js";
import Logo from "./ui/Logo.jsx";

const ITEMS = [
  { icon: PhoneCall, ...contact.emergency },
  { icon: Mail, ...contact.email },
  { icon: MapPin, ...contact.address },
];

function Info({ icon: Icon, label, value, href }) {
  const Value = href ? "a" : "span";

  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"
      >
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <span className="leading-tight">
        <span className="block text-[11px] text-body/80">{label}</span>
        <Value
          {...(href ? { href } : {})}
          className={`block font-display text-[13px] font-semibold text-ink ${
            href ? "transition-colors hover:text-brand" : ""
          }`}
        >
          {value}
        </Value>
      </span>
    </div>
  );
}

/**
 * Desktop utility bar. Below `lg` it steps aside entirely — the Navbar carries
 * the wordmark on small screens and the mobile menu carries the phone number.
 */
export default function TopBar() {
  return (
    <div data-topbar className="hidden bg-mint-soft lg:block">
      <div className="shell flex items-center justify-between gap-6 py-3.5">
        <Logo />

        <ul className="flex items-center">
          {ITEMS.map((item, i) => (
            <li key={item.label} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="mx-7 h-8 w-px bg-line" />}
              <Info {...item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
