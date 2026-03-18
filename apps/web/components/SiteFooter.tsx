import Link from "next/link";

import type { Footer, SiteSettings } from "@bank-dptaspen/shared";

export const SiteFooter = ({ footer, settings }: { footer: Footer; settings: SiteSettings }) => {
  return (
    <footer className="mt-16 border-t border-white/60 bg-brand-navy text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <h2 className="font-serif text-3xl font-semibold">{settings.siteName}</h2>
          {footer.aboutText ? <p className="max-w-md text-sm leading-7 text-white/78">{footer.aboutText}</p> : null}
          <div className="text-sm leading-7 text-white/78">
            <p>{settings.corporateAddress}</p>
            <p>{settings.corporateEmail}</p>
            <p>{settings.corporatePhone}</p>
            {settings.callCenter ? <p>{settings.callCenter}</p> : null}
          </div>
        </div>

        {footer.columns.map((column) => (
          <div key={column.title} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">{column.title}</h3>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <Link className="text-sm text-white/78 hover:text-brand-gold" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>{footer.legalText ?? `© ${new Date().getFullYear()} ${settings.siteName}. Seluruh hak cipta dilindungi.`}</p>
          <div className="flex flex-wrap gap-4">
            {settings.socialLinks.map((link) => (
              <Link key={`${link.label}-${link.href}`} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
