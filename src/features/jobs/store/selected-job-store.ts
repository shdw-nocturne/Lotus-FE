import type { Job } from "@/features/jobs/types/job";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type JobState = {
  selectedJob: Job | null;
  setSelectedJob: (job: Job | null) => void;
};

export const useSelectedJobStore = create<JobState>()(
  persist(
    (set) => ({
      selectedJob: null,
      setSelectedJob: (job: Job | null) => set({ selectedJob: job }),
    }),
    {
      name: "selected-job-storage",
    }
  )
);
