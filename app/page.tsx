import Hero from "../components/Hero";
import CategoryFilters from "../components/CategoryFilters";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Linen Summer Shirt", price: 8500, img: "https://picsum.photos/seed/1/800/600", tag: "New" },
  { id: 2, name: "Tailored Blazer", price: 18500, img: "https://picsum.photos/seed/2/800/600" },
  { id: 3, name: "Classic White Tee", price: 3500, img: "https://picsum.photos/seed/3/800/600", tag: "Best" },
  { id: 4, name: "Suede Ankle Boots", price: 14500, img: "https://picsum.photos/seed/4/800/600" },
  { id: 5, name: "Silk Scarf", price: 4200, img: "https://picsum.photos/seed/5/800/600" },
  { id: 6, name: "Relaxed Jeans", price: 7800, img: "https://picsum.photos/seed/6/800/600" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryFilters />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-deep">Featured</h2>
          <div className="text-sm text-muted">Showing 6 items</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
