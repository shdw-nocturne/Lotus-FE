import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { FileText, CheckCircle2 } from "lucide-react";
import type {
  ApplicationQuestion,
  ApplicationAnswer,
  ApplicationData,
} from "./types";

interface ReviewStepProps {
  applicationData: ApplicationData;
  questions: ApplicationQuestion[];
  resumeName?: string;
}

export const ReviewStep = ({
  applicationData,
  questions,
  resumeName,
}: ReviewStepProps) => {
  const getQuestionText = (questionId: string) => {
    return questions.find((q) => q.id === questionId)?.question || "";
  };

  const formatAnswer = (answer: string | boolean) => {
    if (typeof answer === "boolean") {
      return answer ? "Yes" : "No";
    }
    return answer;
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Review Your Application</h3>
        <p className="text-sm text-muted-foreground">
          Please review your information before submitting
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium mb-2 block">Resume</Label>
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium">{resumeName || "Resume"}</p>
                <p className="text-xs text-muted-foreground">
                  {applicationData.customResumeFile
                    ? `${(applicationData.customResumeFile.size / 1024).toFixed(2)} KB`
                    : "Saved resume"}
                </p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-primary" />
            </CardContent>
          </Card>
        </div>

        {applicationData.answers.length > 0 && (
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Your Answers
            </Label>
            <Card>
              <CardContent className="p-4 space-y-4">
                {applicationData.answers.map((answer, index) => (
                  <div key={answer.questionId} className="space-y-1">
                    <p className="text-sm font-medium">
                      {index + 1}. {getQuestionText(answer.questionId)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatAnswer(answer.answer)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <div className="bg-muted/50 rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          By submitting this application, you confirm that the information
          provided is accurate and complete.
        </p>
      </div>
    </div>
  );
};
