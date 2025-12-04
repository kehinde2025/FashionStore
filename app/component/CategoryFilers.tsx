export default function CategoryFilters() {
  const categories = ["All", "Women", "Men", "Shoes", "Accessories"];
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <div className="flex gap-3 flex-wrap">
        {categories.map((c) => (
          <button key={c} className="px-3 py-1.5 rounded-full border border-sand text-deep text-sm hover:bg-sand/30 transition">
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
