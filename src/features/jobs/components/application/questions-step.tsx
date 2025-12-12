import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Star } from "lucide-react";

import type { ApplicationAnswer, ApplicationQuestion } from "./types";

interface QuestionsStepProps {
  questions: ApplicationQuestion[];
  answers: ApplicationAnswer[];
  onAnswerChange: (
    questionId: string,
    answer: string | boolean | string[] | number
  ) => void;
}

export const QuestionsStep = ({
  questions,
  answers,
  onAnswerChange,
}: QuestionsStepProps) => {
  const getAnswer = (questionId: string) => {
    return answers.find((a) => a.questionId === questionId)?.answer;
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Additional Information</h3>
        <p className="text-sm text-muted-foreground">
          Please answer the following questions
        </p>
      </div>

      <div className="space-y-4">
        {questions.map((question, index) => (
          <div key={question.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-medium">
                {index + 1}. {question.question}
                {question.required && (
                  <span className="text-destructive ml-1">*</span>
                )}
              </Label>
              {question.questionTag === "auto-scored" && (
                <span className="inline-flex items-center rounded-md bg-blue-50 dark:bg-blue-950 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-700/10 dark:ring-blue-300/10">
                  Auto-Scored
                </span>
              )}
              {question.questionTag === "optional" && (
                <span className="inline-flex items-center rounded-md bg-gray-50 dark:bg-gray-900 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400 ring-1 ring-inset ring-gray-500/10">
                  Optional
                </span>
              )}
            </div>

            {question.type === "short-text" && (
              <Input
                value={(getAnswer(question.id) as string) || ""}
                onChange={(e) => onAnswerChange(question.id, e.target.value)}
                placeholder="Your answer"
                className="w-full"
              />
            )}

            {question.type === "long-text" && (
              <textarea
                value={(getAnswer(question.id) as string) || ""}
                onChange={(e) => onAnswerChange(question.id, e.target.value)}
                placeholder="Your answer"
                rows={4}
                className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              />
            )}

            {question.type === "boolean" && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={question.id}
                  checked={(getAnswer(question.id) as boolean) || false}
                  onCheckedChange={(checked) =>
                    onAnswerChange(question.id, checked as boolean)
                  }
                />
                <label
                  htmlFor={question.id}
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  Yes
                </label>
              </div>
            )}

            {question.type === "multiple-choice" && question.options && (
              <Select
                value={(getAnswer(question.id) as string) || ""}
                onValueChange={(value) => onAnswerChange(question.id, value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  {question.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {question.type === "multi-select" && question.options && (
              <div className="space-y-2">
                {question.options.map((option) => {
                  const currentAnswers = (getAnswer(question.id) as string[]) || [];
                  const isChecked = currentAnswers.includes(option);

                  return (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`${question.id}-${option}`}
                        checked={isChecked}
                        onCheckedChange={(checked) => {
                          const newAnswers = checked
                            ? [...currentAnswers, option]
                            : currentAnswers.filter((a) => a !== option);
                          onAnswerChange(question.id, newAnswers);
                        }}
                      />
                      <label
                        htmlFor={`${question.id}-${option}`}
                        className="text-sm cursor-pointer"
                      >
                        {option}
                      </label>
                    </div>
                  );
                })}
              </div>
            )}

            {question.type === "rating" && (
              <div className="flex items-center gap-2">
                {Array.from(
                  { length: (question.maxRating || 5) - (question.minRating || 1) + 1 },
                  (_, i) => i + (question.minRating || 1)
                ).map((rating) => {
                  const currentRating = (getAnswer(question.id) as number) || 0;
                  const isSelected = rating <= currentRating;

                  return (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => onAnswerChange(question.id, rating)}
                      className="transition-colors"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          isSelected
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-sm text-muted-foreground">
                  {(getAnswer(question.id) as number) || 0}/{question.maxRating || 5}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
