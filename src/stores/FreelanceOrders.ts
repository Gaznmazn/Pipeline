import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Orders } from "../types/types";

interface Freelance {
  response: Array<Orders>;
  add: (company: Orders) => void;
  remove: (company: Orders) => void;
}

export const FreelanceStore = create<Freelance>()(
  persist(
    (set) => ({
      response: [],
      add: (company) =>
        set((state) => ({ response: [...state.response, company] })),
      remove: (company) =>
        set((state) => ({
          response: state.response.filter((c) => c !== company),
        })),
    }),
    { name: "FreelanceStore" },
  ),
);
