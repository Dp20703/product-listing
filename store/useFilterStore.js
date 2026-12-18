import { create } from "zustand";

// One store holds the filters and the sort order.
export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  sortOrder: "none", // "none" | "asc" | "desc"
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
}));
