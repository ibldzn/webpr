"use client";

export default function ErrorBoundary() {
  return (
    <div className="container-shell section-gap">
      <div className="panel p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">Terjadi kendala</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-brand-navy">Halaman belum dapat dimuat</h1>
        <p className="mt-4 text-base leading-8 text-brand-ink/75">
          Silakan muat ulang halaman atau periksa koneksi ke layanan CMS internal.
        </p>
      </div>
    </div>
  );
}
