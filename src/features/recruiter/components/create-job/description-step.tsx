import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import type { JobFormData } from "./types";

interface DescriptionStepProps {
  formData: JobFormData;
  onFieldChange: (field: keyof JobFormData, value: string) => void;
}

export const DescriptionStep = ({
  formData,
  onFieldChange,
}: DescriptionStepProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Job Description</h3>
        <p className="text-sm text-muted-foreground">
          Describe the role, responsibilities, and what makes this position
          exciting
        </p>
      </div>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <RichTextEditor
            content={formData.description}
            onChange={(content) => onFieldChange("description", content)}
            placeholder="Describe the role and responsibilities..."
            className="min-h-[300px]"
          />
        </Field>
      </FieldGroup>
    </div>
  );
};
