export default function SectionTitle({
  title,
  desc,
  underline = false
}: {
  title: string;
  desc?: string;
  underline?: boolean;
}) {
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-bold text-slate-900 md:text-3xl dark:text-slate-100">{title}</h2>
      {underline ? <div className="mt-3 h-1 w-40 rounded-full bg-blue-600" /> : null}
      {desc ? (
        <p className={underline ? 'mt-4 text-slate-500 dark:text-slate-400' : 'mt-2 text-slate-500 dark:text-slate-400'}>
          {desc}
        </p>
      ) : null}
    </div>
  );
}
