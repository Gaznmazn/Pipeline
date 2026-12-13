import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Orders } from "../types/types";

interface Freelance {
  response: Array<Orders>;
  add: (order: Orders) => void;
  remove: (order: Orders) => void;
}

export const FreelanceStore = create<Freelance>()(
  persist(
    (set) => ({
      response: [],
      add: (order) =>
        set((state) => ({ response: [...state.response, order] })),
      remove: (order) =>
        set((state) => ({
          response: state.response.filter((c) => c !== order),
        })),
    }),
    { name: "FreelanceStore" },
  ),
);
