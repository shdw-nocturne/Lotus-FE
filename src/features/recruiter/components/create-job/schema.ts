import { z } from "zod";

export const jobFormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  requirements: z.string().min(10, "Requirements must be at least 10 characters"),
  location: z.string().min(2, "Location is required"),
  salary: z.string().min(1, "Salary range is required"),
  employmentType: z.enum(["full-time", "part-time", "contract"]),
});

export type JobFormSchema = z.infer<typeof jobFormSchema>;
