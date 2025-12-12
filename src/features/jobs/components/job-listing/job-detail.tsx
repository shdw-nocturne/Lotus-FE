import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useAuthStore } from "@/store/auth-store";
import {
  Bookmark,
  Briefcase,
  Building2,
  Clock,
  DollarSign,
  MapPin,
  Search,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Job } from "../../types/job";
import { ApplicationModal } from "../application";
import { useState } from "react";

interface JobDetailProps {
  job: Job | null;
}

export const JobDetail = ({ job }: JobDetailProps) => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);

  const handleApplyClick = () => {
    if (!user) {
      navigate("/sign-in");
    } else {
      setIsApplicationModalOpen(true);
    }
  };
  if (!job) {
    return (
      <div className="flex items-center justify-center h-full">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search />
            </EmptyMedia>
            <EmptyTitle>No Job Selected</EmptyTitle>
            <EmptyDescription>
              Select a job from the list to view its details, requirements, and
              application information.
            </EmptyDescription>
          </EmptyHeader>
          {/* <EmptyContent>
            <Button variant="outline">Browse All Jobs</Button>
          </EmptyContent> */}
        </Empty>
      </div>
    );
  }

  return (
    <>
      <div className="h-full overflow-y-auto">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">{job.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mt-2">
              <Building2 className="size-5" />
              <span className="text-lg">{job.company}</span>
            </div>
          </div>

        {/* Job Info */}
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-muted-foreground" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="size-4 text-muted-foreground" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="size-4 text-muted-foreground" />
            <span className="capitalize">
              {job.employmentType.replace("-", " ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-muted-foreground" />
            <span>{job.postedDate}</span>
          </div>
        </div>

        {/* Apply Button */}
        <div className="flex items-center gap-2">
          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={handleApplyClick}
          >
            Apply Now
          </Button>
          <Button
            size={"lg"}
            className="w-full sm:w-auto p-5 cursor-pointer"
            variant={"ghost"}
          >
            <Bookmark className="size-7" />
          </Button>
        </div>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle>Job Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{job.description}</p>
          </CardContent>
        </Card>

        {/* Responsibilities */}
        <Card>
          <CardHeader>
            <CardTitle>Responsibilities</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              {job.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Requirements */}
        <Card>
          <CardHeader>
            <CardTitle>Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              {job.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        </div>
      </div>

      {job && (
        <ApplicationModal
          job={job}
          open={isApplicationModalOpen}
          onOpenChange={setIsApplicationModalOpen}
        />
      )}
    </>
  );
};
