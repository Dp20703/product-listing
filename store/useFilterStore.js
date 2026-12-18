import { create } from "zustand";

// One store holds both filters. Any component can read or update them.

export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
}));
