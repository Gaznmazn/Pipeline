import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Company } from "../types/types";

interface JobsResponse {
  response: Array<Company>;
  add: (company: Company) => void;
  remove: (company: Company) => void;
}

export const JobsResponseStore = create<JobsResponse>()(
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
    { name: "JobsResponseStorage" },
  ),
);
