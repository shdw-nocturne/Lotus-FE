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

export interface JobFormData {
  title: string;
  description: string;
  requirements: string;
  location: string;
  salary: string;
  employmentType: "full-time" | "part-time" | "contract";
  questions?: ApplicationQuestion[];
}
