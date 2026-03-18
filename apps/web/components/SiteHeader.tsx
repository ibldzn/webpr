import Link from "next/link";

import type { Navigation, SiteSettings } from "@bank-dptaspen/shared";

type AnnouncementState = {
  enabled?: boolean;
  text?: string;
  href?: string;
  tone?: string;
};

export const SiteHeader = ({
  navigation,
  settings,
  announcement,
}: {
  navigation: Navigation;
  settings: SiteSettings;
  announcement?: AnnouncementState;
}) => {
  return (
    <header className="border-b border-white/60 bg-white/85 backdrop-blur">
      {announcement?.enabled && announcement.text ? (
        <div className="bg-brand-navy px-4 py-2 text-center text-sm font-semibold text-white">
          {announcement.href ? <Link href={announcement.href}>{announcement.text}</Link> : announcement.text}
        </div>
      ) : null}
      <div className="container-shell flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <Link className="font-serif text-3xl font-semibold text-brand-navy" href="/">
            {settings.siteName}
          </Link>
          {settings.siteTagline ? (
            <p className="text-sm tracking-[0.16em] text-brand-royal/70">{settings.siteTagline}</p>
          ) : null}
        </div>

        <nav aria-label="Primary navigation" className="w-full lg:w-auto">
          <ul className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:gap-5">
            {navigation.primary.map((group) => (
              <li key={`${group.label}-${group.href ?? "group"}`} className="relative">
                {group.children?.length ? (
                  <details className="group">
                    <summary className="cursor-pointer list-none font-semibold text-brand-ink">
                      {group.label}
                    </summary>
                    <div className="mt-3 min-w-64 rounded-2xl border border-brand-mist bg-white p-4 shadow-soft lg:absolute lg:right-0">
                      <ul className="space-y-3">
                        {group.children.map((child) => (
                          <li key={`${child.label}-${child.href}`}>
                            <Link className="block text-sm font-medium text-brand-royal hover:text-brand-gold" href={child.href}>
                              {child.label}
                            </Link>
                            {child.description ? (
                              <p className="mt-1 text-xs leading-5 text-brand-ink/60">{child.description}</p>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ) : group.href ? (
                  <Link className="font-semibold text-brand-ink hover:text-brand-gold" href={group.href}>
                    {group.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-brand-ink">{group.label}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
