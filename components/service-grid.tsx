import Link from "next/link";
import { services } from "@/lib/site-data";

interface ServiceGridProps {
  compact?: boolean;
}

export function ServiceGrid({ compact = false }: ServiceGridProps): React.JSX.Element {
  const items = compact ? services.slice(0, 3) : services;

  return (
    <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <article className="flex min-h-64 flex-col bg-white p-7 transition-colors hover:bg-kader-paper" key={service.slug}>
          <span aria-hidden="true" className="h-1 w-10 bg-kader-yellow" />
          <h2 className="mt-8 text-xl font-bold text-kader-navy">{service.title}</h2>
          <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{service.shortDescription}</p>
          <Link className="mt-6 inline-flex w-fit border-b border-kader-yellow pb-1 text-sm font-bold text-kader-navy hover:border-kader-navy" href={`/services/${service.slug}`}>
            تفاصيل الخدمة
          </Link>
        </article>
      ))}
    </div>
  );
}
