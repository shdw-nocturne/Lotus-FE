import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Stepper } from "@/components/ui/stepper";
import { useState } from "react";
import type { Job } from "../../types/job";
import { QuestionsStep } from "./questions-step";
import { ResumeStep } from "./resume-step";
import { ReviewStep } from "./review-step";
import type { ApplicationData, ApplicationQuestion } from "./types";

interface ApplicationModalProps {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = ["Resume", "Questions", "Review"];

const mockQuestions: ApplicationQuestion[] = [
  {
    id: "q1",
    question: "How many years of experience do you have in this role?",
    type: "select",
    required: true,
    options: ["0-1 years", "1-3 years", "3-5 years", "5+ years"],
  },
  {
    id: "q2",
    question: "Are you authorized to work in this location?",
    type: "boolean",
    required: true,
  },
  {
    id: "q3",
    question: "What is your expected salary range?",
    type: "text",
    required: false,
  },
  {
    id: "q4",
    question: "Why are you interested in this position?",
    type: "text",
    required: true,
  },
];

export const ApplicationModal = ({
  job,
  open,
  onOpenChange,
}: ApplicationModalProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    answers: [],
  });

  const handleResumeSelect = (resumeId: string) => {
    setApplicationData((prev) => ({
      ...prev,
      resumeId,
      customResumeFile: undefined,
    }));
  };

  const handleCustomResumeUpload = (file: File) => {
    setApplicationData((prev) => ({
      ...prev,
      customResumeFile: file,
      resumeId: undefined,
    }));
  };

  const handleAnswerChange = (questionId: string, answer: string | boolean) => {
    setApplicationData((prev) => {
      const existingAnswerIndex = prev.answers.findIndex(
        (a) => a.questionId === questionId
      );

      if (existingAnswerIndex >= 0) {
        const newAnswers = [...prev.answers];
        newAnswers[existingAnswerIndex] = { questionId, answer };
        return { ...prev, answers: newAnswers };
      }

      return {
        ...prev,
        answers: [...prev.answers, { questionId, answer }],
      };
    });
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

  const handleSubmit = () => {
    console.log("Submitting application:", {
      jobId: job.id,
      ...applicationData,
    });
    onOpenChange(false);
    setCurrentStep(0);
    setApplicationData({ answers: [] });
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return !!(applicationData.resumeId || applicationData.customResumeFile);
      case 1:
        const requiredQuestions = mockQuestions.filter((q) => q.required);
        return requiredQuestions.every((q) =>
          applicationData.answers.some(
            (a) => a.questionId === q.id && a.answer !== ""
          )
        );
      case 2:
        return true;
      default:
        return false;
    }
  };

  const getResumeName = () => {
    if (applicationData.customResumeFile) {
      return applicationData.customResumeFile.name;
    }
    if (applicationData.resumeId) {
      return "Software_Engineer_Resume.pdf";
    }
    return undefined;
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setCurrentStep(0);
      setApplicationData({ answers: [] });
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[90vh]  flex flex-col">
        <DialogHeader>
          <DialogTitle>Apply for {job.title}</DialogTitle>
          <DialogDescription>{job.company}</DialogDescription>
        </DialogHeader>

        <div className="shrink-0">
          <Stepper steps={STEPS} currentStep={currentStep} />
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-1">
          {currentStep === 0 && (
            <ResumeStep
              selectedResumeId={applicationData.resumeId}
              customResumeFile={applicationData.customResumeFile}
              onResumeSelect={handleResumeSelect}
              onCustomResumeUpload={handleCustomResumeUpload}
            />
          )}

          {currentStep === 1 && (
            <QuestionsStep
              questions={mockQuestions}
              answers={applicationData.answers}
              onAnswerChange={handleAnswerChange}
            />
          )}

          {currentStep === 2 && (
            <ReviewStep
              applicationData={applicationData}
              questions={mockQuestions}
              resumeName={getResumeName()}
            />
          )}
        </div>

        <DialogFooter className="shrink-0 border-t pt-4">
          <div className="flex justify-between w-full">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext} disabled={!canProceed()}>
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={!canProceed()}>
                Submit Application
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
