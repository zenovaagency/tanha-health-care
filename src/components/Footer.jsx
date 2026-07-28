import { contact, footer, site } from "../data/content.js";
import Logo from "./ui/Logo.jsx";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { phone: Phone, mail: Mail, pin: Pin, clock: Clock } = footer.contactIcons;

  return (
    <footer id="contact" className="bg-night text-white/70">
      <div className="shell border-t border-white/10 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* ——— brand ——— */}
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-[38ch] text-[13px] leading-relaxed">{footer.blurb}</p>

            <ul className="mt-6 flex gap-2.5">
              {footer.social.map(({ label, icon: Icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white/8 text-white/70 transition-colors hover:bg-brand hover:text-white"
                  >
                    <Icon size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ——— link columns ——— */}
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-display text-[14.5px] font-bold text-white">{col.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[13px] transition-colors hover:text-brand">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* ——— contact + hours ——— */}
          <div>
            <h3 className="font-display text-[14.5px] font-bold text-white">Get In Touch</h3>

            <ul className="mt-5 space-y-3.5 text-[13px]">
              <li className="flex gap-2.5">
                <Phone size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <a href={contact.emergency.href} className="transition-colors hover:text-brand">
                  {contact.emergency.value}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <a href={contact.email.href} className="transition-colors hover:text-brand">
                  {contact.email.value}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Pin size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <span>{contact.address.value}</span>
              </li>
            </ul>

            <h4 className="mt-7 flex items-center gap-2 font-display text-[13px] font-bold text-white">
              <Clock size={14} className="text-brand" aria-hidden="true" />
              Opening Hours
            </h4>
            <ul className="mt-3 space-y-2 text-[12.5px]">
              {footer.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 border-b border-white/8 pb-2">
                  <span>{h.day}</span>
                  <span className="text-white/90">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="shell flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-[12px] sm:flex-row">
        <p>
          © {YEAR} {site.name}. All rights reserved.
        </p>
        <ul className="flex gap-5">
          {footer.legal.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-brand">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
