import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Building2, Clock, DollarSign, MapPin } from "lucide-react";
import type { Job } from "../../types/job";

interface JobListItemProps {
  job: Job;
  isSelected: boolean;
  onClick: () => void;
}

export const JobListItem = ({ job, isSelected, onClick }: JobListItemProps) => {
  return (
    <Card
      className={cn(
        "p-4 cursor-pointer hover:border-primary transition-colors",
        isSelected && "border-primary bg-primary/5"
      )}
      onClick={onClick}
    >
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">{job.title}</h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building2 className="size-4" />
          <span>{job.company}</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="size-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="size-4" />
            <span>{job.salary}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="size-3" />
          <span>{job.postedDate}</span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>
      </div>
    </Card>
  );
};
