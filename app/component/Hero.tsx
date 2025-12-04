export default function Hero() {
  return (
    <section className="bg-cream py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-deep leading-tight">
            Timeless fashion. Thoughtfully curated.
          </h1>
          <p className="mt-4 text-muted">
            Discover seasonal must-haves and classic silhouettes. Handpicked fabrics and crafted details for everyday elegance.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="/products" className="inline-flex items-center px-6 py-3 rounded-lg bg-deep text-cream font-medium shadow-soft-contrast hover:opacity-95 transition">
              Shop New Arrivals
            </a>
            <a href="#collections" className="inline-flex items-center px-6 py-3 rounded-lg border border-sand text-deep hover:bg-sand/30 transition">
              Explore Collections
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
