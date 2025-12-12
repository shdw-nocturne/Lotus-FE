import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { JobFormData } from "./types";

interface BasicInfoStepProps {
  formData: JobFormData;
  onFieldChange: (field: keyof JobFormData, value: string) => void;
}

export const BasicInfoStep = ({
  formData,
  onFieldChange,
}: BasicInfoStepProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Basic Information</h3>
        <p className="text-sm text-muted-foreground">
          Enter the basic details about the job position
        </p>
      </div>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="title">Job Title</FieldLabel>
          <Input
            id="title"
            name="title"
            placeholder="e.g. Senior Frontend Developer"
            value={formData.title}
            onChange={(e) => onFieldChange("title", e.target.value)}
            required
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="location">Location</FieldLabel>
          <Input
            id="location"
            name="location"
            placeholder="e.g. San Francisco, CA"
            value={formData.location}
            onChange={(e) => onFieldChange("location", e.target.value)}
            required
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="employmentType">Employment Type</FieldLabel>
          <Select
            value={formData.employmentType}
            onValueChange={(value) => onFieldChange("employmentType", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select employment type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="full-time">Full Time</SelectItem>
              <SelectItem value="part-time">Part Time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel htmlFor="salary">Salary Range</FieldLabel>
          <Input
            id="salary"
            name="salary"
            placeholder="e.g. $100k - $150k"
            value={formData.salary}
            onChange={(e) => onFieldChange("salary", e.target.value)}
            required
          />
        </Field>
      </FieldGroup>
    </div>
  );
};
