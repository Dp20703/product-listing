"use client";

import { useFilterStore } from "@/store/useFilterStore";

export default function Filters({ categories }) {
  // Selectors: each component re-renders only when the value it picks changes
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setCategory = useFilterStore((s) => s.setCategory);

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
    </div>
  );
}
