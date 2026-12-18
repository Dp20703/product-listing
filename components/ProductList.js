"use client";

import { useFilterStore } from "@/store/useFilterStore";
import { useState } from "react";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);

export default function ProductList({ products, onDeleted }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sortOrder = useFilterStore((s) => s.sortOrder);

  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  // Filter by BOTH values from the store
  const filtered = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  // Sort a copy so we never mutate the original array
  const visible = [...filtered];
  if (sortOrder === "asc") visible.sort((a, b) => a.price - b.price);
  if (sortOrder === "desc") visible.sort((a, b) => b.price - a.price);

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;

    setDeleteError("");
    setDeletingId(product.id);
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete product");

      onDeleted(product.id); // page removes it from its state
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  if (visible.length === 0) {
    return <p className="text-gray-500">No products match your filters.</p>;
  }

  return (
    <div className="space-y-3">
      {deleteError && <p className="text-sm text-red-600">{deleteError}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between rounded-lg border border-gray-200 p-4 shadow-sm"
          >
            <div>
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.category}</p>
              <p className="mt-2 text-lg font-medium">{formatPrice(p.price)}</p>
            </div>
            <button
              onClick={() => handleDelete(p)}
              disabled={deletingId === p.id}
              className="mt-3 self-start rounded border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              {deletingId === p.id ? "Deleting..." : "Delete"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
