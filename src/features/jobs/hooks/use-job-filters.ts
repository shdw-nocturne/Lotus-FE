import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { Job } from "../types/job";
import type { JobFilters } from "../components/search-filters";

export const useJobFilters = (jobs: Job[]) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse filters from URL params
  const filters: JobFilters = useMemo(() => {
    const employmentTypesParam = searchParams.get("employmentTypes");
    return {
      search: searchParams.get("search") || "",
      location: searchParams.get("location") || "",
      employmentTypes: employmentTypesParam
        ? employmentTypesParam.split(",")
        : [],
      salaryRange: searchParams.get("salaryRange") || "all",
    };
  }, [searchParams]);

  // Update filters in URL
  const setFilters = (newFilters: JobFilters) => {
    const params = new URLSearchParams(searchParams);

    // Preserve job_id if it exists
    const jobId = params.get("job_id");

    // Remove existing filter params
    params.delete("search");
    params.delete("location");
    params.delete("employmentTypes");
    params.delete("salaryRange");

    // Add new filter params
    if (newFilters.search) {
      params.set("search", newFilters.search);
    }
    if (newFilters.location) {
      params.set("location", newFilters.location);
    }
    if (newFilters.employmentTypes.length > 0) {
      params.set("employmentTypes", newFilters.employmentTypes.join(","));
    }
    if (newFilters.salaryRange && newFilters.salaryRange !== "all") {
      params.set("salaryRange", newFilters.salaryRange);
    }

    // Restore job_id if it existed
    if (jobId) {
      params.set("job_id", jobId);
    }

    setSearchParams(params);
  };

  // Extract unique locations from jobs
  const locations = useMemo(() => {
    const uniqueLocations = new Set(jobs.map((job) => job.location));
    return Array.from(uniqueLocations).sort();
  }, [jobs]);

  // Filter jobs based on current filters
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Location filter
      if (filters.location && job.location !== filters.location) {
        return false;
      }

      // Employment type filter
      if (
        filters.employmentTypes.length > 0 &&
        !filters.employmentTypes.includes(job.employmentType)
      ) {
        return false;
      }

      // Salary range filter
      if (filters.salaryRange !== "all") {
        const salary = parseSalary(job.salary);
        if (!matchesSalaryRange(salary, filters.salaryRange)) {
          return false;
        }
      }

      return true;
    });
  }, [jobs, filters]);

  return {
    filters,
    setFilters,
    filteredJobs,
    locations,
  };
};

// Helper function to parse salary string to number
function parseSalary(salaryString: string): number {
  const match = salaryString.match(/\$?([\d,]+)k?/i);
  if (!match) return 0;

  const value = parseInt(match[1].replace(/,/g, ""));
  // If the string contains 'k', multiply by 1000
  if (salaryString.toLowerCase().includes("k")) {
    return value * 1000;
  }
  return value;
}

// Helper function to check if salary matches range
function matchesSalaryRange(salary: number, range: string): boolean {
  switch (range) {
    case "0-50k":
      return salary < 50000;
    case "50k-80k":
      return salary >= 50000 && salary < 80000;
    case "80k-120k":
      return salary >= 80000 && salary < 120000;
    case "120k+":
      return salary >= 120000;
    default:
      return true;
  }
}
