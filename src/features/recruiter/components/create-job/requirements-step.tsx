import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import type { JobFormData } from "./types";

interface RequirementsStepProps {
  formData: JobFormData;
  onFieldChange: (field: keyof JobFormData, value: string) => void;
}

export const RequirementsStep = ({
  formData,
  onFieldChange,
}: RequirementsStepProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Requirements</h3>
        <p className="text-sm text-muted-foreground">
          List the required skills, qualifications, and experience needed for
          this role
        </p>
      </div>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="requirements">Requirements</FieldLabel>
          <RichTextEditor
            content={formData.requirements}
            onChange={(content) => onFieldChange("requirements", content)}
            placeholder="List the required skills and qualifications..."
            className="min-h-[300px]"
          />
        </Field>
      </FieldGroup>
    </div>
  );
};
