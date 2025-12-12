import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GripVertical, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ApplicationQuestion, JobFormData } from "./types";

interface AIQuestionsStepProps {
  formData: JobFormData;
  onQuestionsChange: (questions: ApplicationQuestion[]) => void;
}

export const AIQuestionsStep = ({
  formData,
  onQuestionsChange,
}: AIQuestionsStepProps) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateQuestions = async () => {
    setIsGenerating(true);

    // Simulate AI generation - in production, this would call an AI API
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const generatedQuestions: ApplicationQuestion[] = [
      {
        id: `q-${Date.now()}-1`,
        question: "How many years of experience do you have in this role?",
        type: "multiple-choice",
        required: true,
        questionTag: "mandatory",
        options: ["0-1 years", "1-3 years", "3-5 years", "5+ years"],
      },
      {
        id: `q-${Date.now()}-2`,
        question: `Are you authorized to work in ${formData.location}?`,
        type: "boolean",
        required: true,
        questionTag: "mandatory",
      },
      {
        id: `q-${Date.now()}-3`,
        question: "What is your expected salary range?",
        type: "short-text",
        required: false,
        questionTag: "optional",
      },
      {
        id: `q-${Date.now()}-4`,
        question: `Why are you interested in this ${formData.title} position?`,
        type: "long-text",
        required: true,
        questionTag: "auto-scored",
        scoringCriteria: "Evaluate alignment with company values and role understanding",
      },
      {
        id: `q-${Date.now()}-5`,
        question: "Rate your proficiency in the required skills",
        type: "rating",
        required: true,
        questionTag: "mandatory",
        minRating: 1,
        maxRating: 5,
      },
    ];

    onQuestionsChange(generatedQuestions);
    setIsGenerating(false);
  };

  const addQuestion = () => {
    const newQuestion: ApplicationQuestion = {
      id: `q-${Date.now()}`,
      question: "",
      type: "short-text",
      required: false,
      questionTag: "optional",
    };
    onQuestionsChange([...(formData.questions || []), newQuestion]);
  };

  const updateQuestion = (
    id: string,
    updates: Partial<ApplicationQuestion>
  ) => {
    const updated = (formData.questions || []).map((q) =>
      q.id === id ? { ...q, ...updates } : q
    );
    onQuestionsChange(updated);
  };

  const removeQuestion = (id: string) => {
    const filtered = (formData.questions || []).filter((q) => q.id !== id);
    onQuestionsChange(filtered);
  };

  const questions = formData.questions || [];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Application Questions</h3>
        <p className="text-sm text-muted-foreground">
          Create your own custom questions for applicants
        </p>
      </div>

      <div className="flex gap-2 justify-end items-end">
        <Button
          type="button"
          onClick={generateQuestions}
          disabled={isGenerating}
          className="flex-1 hidden"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          {isGenerating ? "Generating..." : "Generate AI Questions"}
        </Button>
        <Button type="button" variant="outline" onClick={addQuestion}>
          <Plus className="w-4 h-4 mr-2" />
          Add Question
        </Button>
      </div>

      <div className="overflow-auto max-h-[55vh]">
        {questions.length > 0 && (
          <div className="space-y-4 pr-4">
            {questions.map((question, index) => (
              <div
                key={question.id}
                className="border border-border rounded-lg p-4 space-y-4 bg-card"
              >
                <div className="flex items-start gap-3">
                  <GripVertical className="w-5 h-5 text-muted-foreground mt-2 cursor-grab" />
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <Label className="text-sm font-medium mb-1 block">
                          Question {index + 1}
                        </Label>
                        <Input
                          value={question.question}
                          onChange={(e) =>
                            updateQuestion(question.id, {
                              question: e.target.value,
                            })
                          }
                          placeholder="Enter your question..."
                          className="w-full"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeQuestion(question.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel>Question Type</FieldLabel>
                        <Select
                          value={question.type}
                          onValueChange={(value) => {
                            const newType =
                              value as ApplicationQuestion["type"];
                            const updates: Partial<ApplicationQuestion> = {
                              type: newType,
                            };

                            // Set default options for choice-based types
                            if (
                              newType === "multiple-choice" ||
                              newType === "multi-select"
                            ) {
                              updates.options = ["Option 1", "Option 2"];
                            } else {
                              updates.options = undefined;
                            }

                            // Set default rating range
                            if (newType === "rating") {
                              updates.minRating = 1;
                              updates.maxRating = 5;
                            } else {
                              updates.minRating = undefined;
                              updates.maxRating = undefined;
                            }

                            updateQuestion(question.id, updates);
                          }}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="short-text">
                              Short Text
                            </SelectItem>
                            <SelectItem value="long-text">Long Text</SelectItem>
                            <SelectItem value="boolean">Yes/No</SelectItem>
                            <SelectItem value="multiple-choice">
                              Multiple Choice (Radio)
                            </SelectItem>
                            <SelectItem value="multi-select">
                              Multi-Select (Checkbox)
                            </SelectItem>
                            <SelectItem value="rating">Rating/Scale</SelectItem>
                          </SelectContent>
                        </Select>
                      </Field>

                      <Field>
                        <FieldLabel>Question Tag</FieldLabel>
                        <Select
                          value={question.questionTag}
                          onValueChange={(value) => {
                            const tag = value as "mandatory" | "optional" | "auto-scored";
                            updateQuestion(question.id, {
                              questionTag: tag,
                              required: tag === "mandatory" || tag === "auto-scored",
                              scoringCriteria: tag === "auto-scored"
                                ? question.scoringCriteria || "Evaluate response quality and relevance"
                                : undefined,
                            });
                          }}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mandatory">Mandatory</SelectItem>
                            <SelectItem value="optional">Optional</SelectItem>
                            <SelectItem value="auto-scored">Auto-Scored</SelectItem>
                          </SelectContent>
                        </Select>
                      </Field>
                    </div>

                    {(question.type === "multiple-choice" ||
                      question.type === "multi-select") && (
                      <Field>
                        <FieldLabel>Options (comma-separated)</FieldLabel>
                        <Input
                          value={question.options?.join(", ") || ""}
                          onChange={(e) =>
                            updateQuestion(question.id, {
                              options: e.target.value
                                .split(",")
                                .map((o) => o.trim())
                                .filter((o) => o),
                            })
                          }
                          placeholder="Option 1, Option 2, Option 3"
                        />
                      </Field>
                    )}

                    {question.type === "rating" && (
                      <div className="grid grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>Min Rating</FieldLabel>
                          <Input
                            type="number"
                            value={question.minRating || 1}
                            onChange={(e) =>
                              updateQuestion(question.id, {
                                minRating: parseInt(e.target.value) || 1,
                              })
                            }
                            min={1}
                          />
                        </Field>
                        <Field>
                          <FieldLabel>Max Rating</FieldLabel>
                          <Input
                            type="number"
                            value={question.maxRating || 5}
                            onChange={(e) =>
                              updateQuestion(question.id, {
                                maxRating: parseInt(e.target.value) || 5,
                              })
                            }
                            min={question.minRating || 1}
                          />
                        </Field>
                      </div>
                    )}

                    {question.questionTag === "auto-scored" && (
                      <Field>
                        <FieldLabel>Scoring Criteria</FieldLabel>
                        <textarea
                          value={question.scoringCriteria || ""}
                          onChange={(e) =>
                            updateQuestion(question.id, {
                              scoringCriteria: e.target.value,
                            })
                          }
                          placeholder="Describe what makes a good answer to this question..."
                          rows={3}
                          className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          This criteria will be used to automatically evaluate and score responses
                        </p>
                      </Field>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {questions.length === 0 && (
        <div className="text-center py-12 border border-dashed border-border rounded-lg">
          <Sparkles className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h4 className="text-sm font-medium mb-1">No questions yet</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Generate AI questions or add your own custom questions
          </p>
        </div>
      )}
    </div>
  );
};
