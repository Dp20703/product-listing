"use client";

import Filters from "@/components/Filters";
import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to load products");
        setProducts(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // Put the new product at the top of the list without refetching
  function handleAdded(product) {
    setProducts((prev) => [product, ...prev]);
  }

  // Remove a deleted product from the list without refetching
  function handleDeleted(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  const categories = [...new Set(products.map((p) => p.category))].sort();

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-8">
      <h1 className="text-2xl font-bold">Product Listing</h1>

      <ProductForm categories={categories} onAdded={handleAdded} />
      <Filters categories={categories} />

      {loading && <p className="text-gray-500">Loading products...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && (
        <ProductList products={products} onDeleted={handleDeleted} />
      )}
    </main>
  );
}
