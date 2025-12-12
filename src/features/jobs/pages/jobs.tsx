import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useSelectedJobStore } from "@/features/jobs/store/selected-job-store";
import { useIsMobile } from "@/hooks";
import { useSearchParams } from "react-router-dom";
import { JobDetail, JobListItem } from "../components/job-listing";
import { JobSearchFilters } from "../components/search-filters";
import { mockJobs } from "../data/mock-jobs";
import { useJobFilters } from "../hooks/use-job-filters";
import type { Job } from "../types/job";

export const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedJob, setSelectedJob } = useSelectedJobStore();
  const { filters, setFilters, filteredJobs, locations } =
    useJobFilters(mockJobs);
  const isMobile = useIsMobile();

  const onSetSelectedJob = (job: Job) => {
    setSelectedJob(job);
    searchParams.set("job_id", job.id);
    setSearchParams(searchParams);
  };

  const onCloseSheet = () => {
    setSelectedJob(null);
    searchParams.delete("job_id");
    setSearchParams(searchParams);
  };
  // console.count("Jobs Page Render");

  return (
    <div className="h-full py-8">
      <div className="grid lg:grid-cols-12 h-[calc(100vh-4rem)] overflow-hidden  ">
        {/* Left Side - Job List */}
        <div className="lg:col-span-4 border-r bg-muted/30 rounded-lg ">
          <div className="p-4 space-y-4">
            <JobSearchFilters
              filters={filters}
              onFiltersChange={setFilters}
              locations={locations}
              totalResults={filteredJobs.length}
            />
          </div>
          <ScrollArea className="h-[calc(100vh-18rem)] p-4">
            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobListItem
                    key={job.id}
                    job={job}
                    isSelected={selectedJob?.id === job.id}
                    onClick={() => onSetSelectedJob(job)}
                  />
                ))
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <p>No jobs found matching your criteria</p>
                  <p className="text-sm mt-2">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Right Side - Job Details (Desktop) */}
        {!isMobile && (
          <div className="hidden lg:block lg:col-span-8 overflow-y-auto p-6 bg-background">
            <JobDetail job={selectedJob} />
          </div>
        )}
      </div>

      {/* SheetMobile Sheet - Job Details  for mobile*/}
      {isMobile && (
        <Sheet
          open={!!selectedJob}
          onOpenChange={(open) => !open && onCloseSheet()}
        >
          <SheetContent side="bottom" className="h-full p-0 lg:hidden">
            <SheetHeader className="p-6 pb-4">
              <SheetTitle>Job Details</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto h-[calc(90vh-5rem)] p-6">
              <JobDetail job={selectedJob} />
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
};
