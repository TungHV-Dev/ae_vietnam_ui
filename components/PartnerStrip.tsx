export default function PartnerStrip({
  partners
}: {
  partners: { name: string; image: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {partners.map((item) => (
        <div
          key={item.name}
          className="overflow-hidden rounded-xl border border-dashed border-slate-200 bg-white/70 text-center text-sm font-semibold text-slate-500 dark:border-slate-800/70 dark:bg-slate-900/70 dark:text-slate-300"
        >
          <div
            className="h-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
          />
          <div className="px-3 py-2">{item.name}</div>
        </div>
      ))}
    </div>
  );
}
