"use client";

import { useState } from "react";

import type { CalculatorConfig, ProductCategorySlug } from "@bank-dptaspen/shared";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

export const ProductCalculator = ({
  category,
  config,
}: {
  category: ProductCategorySlug;
  config: CalculatorConfig;
}) => {
  const [amount, setAmount] = useState("");
  const [term, setTerm] = useState(config.options?.[0]?.value ?? "");

  const selectedOption = config.options?.find((option) => option.value === term) ?? config.options?.[0];

  const amountNumber = Number(amount || 0);
  const termNumber = Number(term || 0);
  const rate = Number(selectedOption?.interestRate ?? 0);
  const yearlyInterest = amountNumber * (rate / 100);
  const estimatedFinalValue = amountNumber + (yearlyInterest * termNumber) / 12;
  const estimatedInstallment =
    termNumber > 0 ? amountNumber / termNumber + yearlyInterest / 12 : 0;
  const resultLabel =
    category === "kredit" ? "Estimasi angsuran per bulan" : "Estimasi nilai akhir";
  const resultValue =
    category === "kredit" ? estimatedInstallment : estimatedFinalValue;

  if (!config.enabled || !config.options?.length) {
    return null;
  }

  return (
    <section className="panel p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Simulasi</p>
      <h2 className="mt-3 text-2xl font-semibold text-brand-navy">
        {config.title ?? "Simulasi Produk"}
      </h2>
      {config.description ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-brand-ink/75">{config.description}</p>
      ) : null}

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-navy">
            {config.amountLabel ?? "Nominal"}
          </span>
          <input
            className="w-full rounded-2xl border border-brand-mist bg-white px-4 py-3 text-sm outline-none ring-brand-gold/40 transition focus:ring-2"
            inputMode="numeric"
            placeholder={config.amountPlaceholder ?? "Masukkan nominal"}
            type="text"
            value={amount}
            onChange={(event) => setAmount(event.target.value.replace(/[^\d]/g, ""))}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-navy">
            {config.termLabel ?? "Tenor"}
          </span>
          <select
            className="w-full rounded-2xl border border-brand-mist bg-white px-4 py-3 text-sm outline-none ring-brand-gold/40 transition focus:ring-2"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          >
            {config.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-brand-mist bg-brand-sand px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-royal/70">
            Suku Bunga
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-navy">{rate}% p.a.</p>
        </article>
        <article className="rounded-2xl border border-brand-mist bg-brand-sand px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-royal/70">
            {resultLabel}
          </p>
          <p className="mt-2 text-xl font-semibold text-brand-navy">
            {formatCurrency(resultValue)}
          </p>
        </article>
        <article className="rounded-2xl border border-brand-mist bg-brand-sand px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-royal/70">
            Catatan
          </p>
          <p className="mt-2 text-sm leading-7 text-brand-ink/75">
            Simulasi ini bersifat indikatif dan harus diverifikasi kembali oleh tim operasional.
          </p>
        </article>
      </div>
    </section>
  );
};
