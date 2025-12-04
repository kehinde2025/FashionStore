import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: number;
  img: string;
  tag?: string;
}

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="bg-white rounded-xl shadow-soft p-4 flex flex-col">
      <div className="relative w-full h-56 rounded-md overflow-hidden">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
      </div>

      <div className="mt-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-deep">{p.name}</h3>
          {p.tag && <span className="text-xs px-2 py-1 rounded-md bg-sand text-deep">{p.tag}</span>}
        </div>
        <p className="mt-3 text-sm text-muted">Made from premium materials — detailed craftsmanship.</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-lg font-bold text-deep">₦{p.price.toLocaleString()}</div>
          <button className="px-3 py-2 rounded-lg bg-deep text-cream text-sm font-medium hover:opacity-95 transition">
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
