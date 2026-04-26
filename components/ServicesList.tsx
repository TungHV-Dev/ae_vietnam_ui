import type { ServiceItem } from '@/lib/data';

export default function ServicesList({
  services,
  label = 'Service'
}: {
  services: ServiceItem[];
  label?: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800/70 dark:bg-slate-900"
        >
          <div
            className="aspect-[3/2] w-full rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
          />
          <span className="mt-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
            {label}
          </span>
          <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
          <p className="mt-2 text-slate-500 dark:text-slate-400">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
