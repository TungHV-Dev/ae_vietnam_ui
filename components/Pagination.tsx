export default function Pagination({
  page,
  totalPages,
  onPage
}: {
  page: number;
  totalPages: number;
  onPage: (value: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2">
      {Array.from({ length: totalPages }).map((_, index) => {
        const value = index + 1;
        const isActive = value === page;
        return (
          <button
            key={value}
            onClick={() => onPage(value)}
            disabled={isActive}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-soft'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50 dark:border-slate-800/70 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {value}
          </button>
        );
      })}
    </div>
  );
}
