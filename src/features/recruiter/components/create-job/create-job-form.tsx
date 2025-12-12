import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Stepper } from "@/components/ui/stepper";
import { useState } from "react";
import { AIQuestionsStep } from "./ai-questions-step";
import { BasicInfoStep } from "./basic-info-step";
import { DescriptionStep } from "./description-step";
import { RequirementsStep } from "./requirements-step";
import type { ApplicationQuestion, JobFormData } from "./types";

interface CreateJobFormProps {
  onSubmit: (data: JobFormData) => void;
  onCancel: () => void;
}

const STEPS = ["Basic Info", "Description", "Requirements", "Questions"];

export const CreateJobForm = ({ onSubmit, onCancel }: CreateJobFormProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<JobFormData>({
    title: "",
    description: "",
    requirements: "",
    location: "",
    salary: "",
    employmentType: "full-time",
  });

  const handleFieldChange = (field: keyof JobFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleQuestionsChange = (questions: ApplicationQuestion[]) => {
    setFormData((prev) => ({
      ...prev,
      questions,
    }));
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return !!(
          formData.title &&
          formData.location &&
          formData.employmentType &&
          formData.salary
        );
      case 1:
        return !!formData.description;
      case 2:
        return !!formData.requirements;
      case 3:
        // AI Questions are optional
        return true;
      default:
        return false;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
      <div className="shrink-0 mb-6">
        <Stepper steps={STEPS} currentStep={currentStep} />
      </div>

      <ScrollArea className="flex-1 mb-6">
        {currentStep === 0 && (
          <BasicInfoStep
            formData={formData}
            onFieldChange={handleFieldChange}
          />
        )}

        {currentStep === 1 && (
          <DescriptionStep
            formData={formData}
            onFieldChange={handleFieldChange}
          />
        )}

        {currentStep === 2 && (
          <RequirementsStep
            formData={formData}
            onFieldChange={handleFieldChange}
          />
        )}

        {currentStep === 3 && (
          <AIQuestionsStep
            formData={formData}
            onQuestionsChange={handleQuestionsChange}
          />
        )}
      </ScrollArea>

      <div className="shrink-0 flex gap-2 justify-end border-t pt-4">
        {currentStep > 0 && (
          <Button type="button" variant="outline" onClick={handleBack}>
            Back
          </Button>
        )}
        {currentStep === 0 && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        {currentStep < STEPS.length - 1 ? (
          <Button type="button" onClick={handleNext} disabled={!canProceed()}>
            Next
          </Button>
        ) : (
          <Button type="submit" disabled={!canProceed()}>
            Create Job Posting
          </Button>
        )}
      </div>
    </form>
  );
};
