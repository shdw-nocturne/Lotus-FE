export interface Resume {
  id: string;
  name: string;
  uploadedAt: Date;
  fileUrl: string;
}

export interface ApplicationQuestion {
  id: string;
  question: string;
  type:
    | "short-text"
    | "long-text"
    | "boolean"
    | "multiple-choice"
    | "multi-select"
    | "rating";
  required: boolean;
  questionTag: "mandatory" | "optional" | "auto-scored";
  options?: string[];
  minRating?: number;
  maxRating?: number;
  scoringCriteria?: string; // For auto-scored questions
}

export interface ApplicationAnswer {
  questionId: string;
  answer: string | boolean | string[] | number;
}

export interface ApplicationData {
  resumeId?: string;
  customResumeFile?: File;
  answers: ApplicationAnswer[];
}
