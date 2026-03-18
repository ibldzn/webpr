import Link from "next/link";

import type { HeroBlock } from "@bank-dptaspen/shared";

export const HeroBanner = ({ hero }: { hero: HeroBlock }) => {
  return (
    <section className="panel overflow-hidden">
      <div className="grid gap-8 p-8 md:grid-cols-[1.15fr_0.85fr] md:p-12">
        <div className="space-y-5">
          {hero.eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-gold">
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight text-brand-navy md:text-5xl">
            {hero.title}
          </h1>
          {hero.description ? (
            <p className="max-w-2xl text-base leading-8 text-brand-ink/80 md:text-lg">
              {hero.description}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3 pt-4">
            {hero.primaryAction ? (
              <Link
                className="rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-royal"
                href={hero.primaryAction.href}
              >
                {hero.primaryAction.label}
              </Link>
            ) : null}
            {hero.secondaryAction ? (
              <Link
                className="rounded-full border border-brand-navy/15 bg-white px-6 py-3 text-sm font-semibold text-brand-navy hover:border-brand-gold hover:text-brand-gold"
                href={hero.secondaryAction.href}
              >
                {hero.secondaryAction.label}
              </Link>
            ) : null}
          </div>
        </div>
        <div className="flex items-end justify-end">
          <div className="rounded-[2rem] border border-brand-mist/70 bg-gradient-to-br from-brand-navy via-brand-royal to-brand-gold p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/70">
              Profil Korporasi
            </p>
            <p className="mt-4 text-2xl font-semibold leading-tight">
              Solusi perbankan yang formal, terpercaya, dan mudah dikelola internal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
