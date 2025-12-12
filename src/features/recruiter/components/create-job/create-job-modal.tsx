import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { JobFormData } from "./types";
import { CreateJobForm } from "@/features/recruiter/components/create-job/create-job-form";

interface CreateJobModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateJobModal = ({ open, onOpenChange }: CreateJobModalProps) => {
  const handleSubmit = (data: JobFormData) => {
    console.log("Job posting created:", data);
    // TODO: Add API call to create job posting
    // onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl ">
        <DialogHeader>
          <DialogTitle>Create New Job Posting</DialogTitle>
          <DialogDescription>
            Fill out the form below to create a new job posting.
          </DialogDescription>
        </DialogHeader>
        <CreateJobForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </DialogContent>
    </Dialog>
  );
};
