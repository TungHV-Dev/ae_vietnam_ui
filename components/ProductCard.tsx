import type { Product } from '@/lib/data';

export default function ProductCard({
  product,
  onAdd,
  buttonLabel = 'Add'
}: {
  product: Product;
  onAdd?: (product: Product) => void;
  buttonLabel?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800/70 dark:bg-slate-900">
      {product.image ? (
        <div
          className="aspect-[3/2] w-full rounded-xl bg-cover bg-center"
          style={{ backgroundImage: `url(${product.image})` }}
        />
      ) : null}
      <span className="mt-4 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
        {product.category}
      </span>
      <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">{product.name}</h3>
      <p className="mt-2 text-lg font-bold text-blue-600 dark:text-blue-300">
        {product.price.toLocaleString('vi-VN')} VND
      </p>
      {onAdd ? (
        <button
          className="mt-4 w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 px-4 py-2 text-sm font-semibold text-white shadow-soft"
          onClick={() => onAdd(product)}
        >
          {buttonLabel}
        </button>
      ) : null}
    </div>
  );
}
