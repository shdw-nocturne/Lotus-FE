export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  employmentType: "full-time" | "part-time" | "contract";
  postedDate: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}
