export default function NotFound() {
  return (
    <div className="container-shell section-gap">
      <div className="panel p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">404</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-brand-navy">Halaman tidak ditemukan</h1>
        <p className="mt-4 text-base leading-8 text-brand-ink/75">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan ke alamat lain.
        </p>
      </div>
    </div>
  );
}
