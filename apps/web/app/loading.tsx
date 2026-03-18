export default function Loading() {
  return (
    <div className="container-shell section-gap">
      <div className="panel p-10">
        <div className="h-6 w-40 animate-pulse rounded-full bg-brand-mist" />
        <div className="mt-5 h-12 w-2/3 animate-pulse rounded-2xl bg-brand-mist" />
        <div className="mt-4 h-28 w-full animate-pulse rounded-3xl bg-brand-mist" />
      </div>
    </div>
  );
}
