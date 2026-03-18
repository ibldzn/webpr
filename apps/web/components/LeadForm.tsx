"use client";

import { useState } from "react";

import type { LeadType } from "@bank-dptaspen/shared";

const formLabels: Record<LeadType, string> = {
  credit: "Formulir Kredit",
  deposit: "Formulir Deposito",
  savings: "Formulir Tabungan",
};

export const LeadForm = ({ type, path }: { type: LeadType; path: string }) => {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  return (
    <form
      className="panel space-y-5 p-6"
      onSubmit={async (event) => {
        event.preventDefault();
        setStatus("submitting");
        setMessage("");

        const form = event.currentTarget;
        const formData = new FormData(form);
        const payload = Object.fromEntries(formData.entries());

        const response = await fetch("/api/forms/lead", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...payload,
            leadType: type,
            sourcePath: path,
          }),
        });

        if (response.ok) {
          form.reset();
          setStatus("success");
          setMessage("Pengajuan Anda berhasil dikirim. Tim kami akan menindaklanjuti.");
          return;
        }

        setStatus("error");
        setMessage("Pengajuan belum dapat diproses. Silakan coba kembali.");
      }}
    >
      <div>
        <h2 className="text-2xl font-semibold text-brand-navy">{formLabels[type]}</h2>
        <p className="mt-2 text-sm leading-7 text-brand-ink/70">
          Formulir ini menjadi titik awal permintaan informasi dan akan diteruskan ke tim internal terkait.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span>Nama lengkap</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="fullName" required />
        </label>
        <label className="space-y-2 text-sm">
          <span>Nomor telepon</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="phone" required />
        </label>
        <label className="space-y-2 text-sm">
          <span>Email</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="email" type="email" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Kota / domisili</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="city" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Jabatan / pekerjaan</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="jobTitle" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Nilai pengajuan / penempatan</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="amount" type="number" />
        </label>
      </div>
      <label className="space-y-2 text-sm">
        <span>Pesan</span>
        <textarea className="min-h-32 w-full rounded-2xl border border-brand-mist px-4 py-3" name="message" />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-royal disabled:opacity-60"
          disabled={status === "submitting"}
          type="submit"
        >
          {status === "submitting" ? "Mengirim..." : "Kirim Pengajuan"}
        </button>
        {message ? (
          <p className={status === "success" ? "text-sm text-green-700" : "text-sm text-red-700"}>{message}</p>
        ) : null}
      </div>
    </form>
  );
};
