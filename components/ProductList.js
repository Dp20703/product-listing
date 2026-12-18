"use client";

import { useFilterStore } from "@/store/useFilterStore";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);

export default function ProductList({ products }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);

  // The list filters by BOTH values from the store
  const filtered = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    return <p className="text-gray-500">No products match your filters.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((p) => (
        <div
          key={p.id}
          className="rounded-lg border border-gray-200 p-4 shadow-sm"
        >
          <h3 className="font-semibold">{p.name}</h3>
          <p className="text-sm text-gray-500">{p.category}</p>
          <p className="mt-2 text-lg font-medium">{formatPrice(p.price)}</p>
        </div>
      ))}
    </div>
  );
}
