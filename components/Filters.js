"use client";

import { useFilterStore } from "@/store/useFilterStore";

export default function Filters({ categories }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sortOrder = useFilterStore((s) => s.sortOrder);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setCategory = useFilterStore((s) => s.setCategory);
  const setSortOrder = useFilterStore((s) => s.setSortOrder);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name..."
        className="w-full rounded border border-gray-300 px-3 py-2 sm:flex-1"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="rounded border border-gray-300 px-3 py-2"
      >
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="rounded border border-gray-300 px-3 py-2"
      >
        <option value="none">Sort: Newest first</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
}
