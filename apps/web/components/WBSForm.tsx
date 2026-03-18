"use client";

import { useState } from "react";

export const WBSForm = ({ path }: { path: string }) => {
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
        formData.set("sourcePath", path);

        const response = await fetch("/api/forms/wbs", {
          method: "POST",
          body: formData,
        });

        if (response.ok) {
          form.reset();
          setStatus("success");
          setMessage("Laporan telah diterima dan hanya dapat diakses oleh pihak internal berwenang.");
          return;
        }

        setStatus("error");
        setMessage("Laporan belum dapat dikirim. Silakan ulangi beberapa saat lagi.");
      }}
    >
      <div>
        <h2 className="text-2xl font-semibold text-brand-navy">Whistle Blowing System</h2>
        <p className="mt-2 text-sm leading-7 text-brand-ink/70">
          Gunakan formulir ini untuk menyampaikan dugaan pelanggaran. Data bersifat terbatas dan tidak dipublikasikan.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span>Nama pelapor</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="fullName" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Email</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="email" type="email" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Nomor telepon</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="phone" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Jenis tindakan</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="incidentType" required />
        </label>
        <label className="space-y-2 text-sm">
          <span>Nama terlapor</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="reportedPersonName" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Jabatan terlapor</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="reportedPersonRole" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Waktu kejadian</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="incidentDate" type="date" />
        </label>
        <label className="space-y-2 text-sm">
          <span>Lokasi kejadian</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="incidentLocation" />
        </label>
        <label className="space-y-2 text-sm md:col-span-2">
          <span>Nominal kerugian / nilai terkait</span>
          <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="incidentValue" type="number" />
        </label>
      </div>
      <label className="space-y-2 text-sm">
        <span>Kronologi kejadian</span>
        <textarea className="min-h-40 w-full rounded-2xl border border-brand-mist px-4 py-3" name="chronology" required />
      </label>
      <label className="space-y-2 text-sm">
        <span>File bukti</span>
        <input className="w-full rounded-2xl border border-brand-mist px-4 py-3" name="file" type="file" />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-royal disabled:opacity-60"
          disabled={status === "submitting"}
          type="submit"
        >
          {status === "submitting" ? "Mengirim..." : "Kirim Laporan"}
        </button>
        {message ? (
          <p className={status === "success" ? "text-sm text-green-700" : "text-sm text-red-700"}>{message}</p>
        ) : null}
      </div>
    </form>
  );
};
