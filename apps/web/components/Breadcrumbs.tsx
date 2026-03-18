import Link from "next/link";

type BreadcrumbsProps = {
  items: Array<{
    label: string;
    href: string;
  }>;
};

export const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  if (items.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-royal/80">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.href}-${item.label}`} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page" className="font-semibold text-brand-ink">
                  {item.label}
                </span>
              ) : (
                <Link className="hover:text-brand-gold" href={item.href}>
                  {item.label}
                </Link>
              )}
              {!isLast ? <span>/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
