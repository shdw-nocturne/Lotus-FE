import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { FileText, Upload, CheckCircle2 } from "lucide-react";
import { useState, useRef } from "react";
import type { Resume } from "./types";
import { cn } from "@/lib/utils";

interface ResumeStepProps {
  selectedResumeId?: string;
  customResumeFile?: File;
  onResumeSelect: (resumeId: string) => void;
  onCustomResumeUpload: (file: File) => void;
}

const mockResumes: Resume[] = [
  {
    id: "1",
    name: "Software_Engineer_Resume.pdf",
    uploadedAt: new Date("2024-01-15"),
    fileUrl: "#",
  },
  {
    id: "2",
    name: "Full_Stack_Developer_CV.pdf",
    uploadedAt: new Date("2024-02-20"),
    fileUrl: "#",
  },
];

export const ResumeStep = ({
  selectedResumeId,
  customResumeFile,
  onResumeSelect,
  onCustomResumeUpload,
}: ResumeStepProps) => {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        onCustomResumeUpload(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onCustomResumeUpload(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const isCustomFileSelected = !!customResumeFile;
  const isSavedResumeSelected = !!selectedResumeId && !customResumeFile;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Upload Your Resume</h3>
        <p className="text-sm text-muted-foreground">
          Choose from your saved resumes or upload a new one
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium mb-3 block">
            Upload New Resume
          </Label>
          <div
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer",
              {
                "border-primary bg-primary/5": dragActive || isCustomFileSelected,
                "border-muted-foreground/30 hover:border-muted-foreground/50":
                  !dragActive && !isCustomFileSelected,
              }
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={handleUploadClick}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf"
              onChange={handleFileChange}
            />
            {isCustomFileSelected ? (
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-12 h-12 text-primary" />
                <p className="text-sm font-medium">{customResumeFile.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(customResumeFile.size / 1024).toFixed(2)} KB
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUploadClick();
                  }}
                >
                  Change File
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-12 h-12 text-muted-foreground" />
                <p className="text-sm font-medium">
                  Drag and drop your resume here
                </p>
                <p className="text-xs text-muted-foreground">
                  or click to browse (PDF only)
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or choose from saved resumes
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Saved Resumes</Label>
          <div className="space-y-2">
            {mockResumes.map((resume) => (
              <Card
                key={resume.id}
                className={cn(
                  "cursor-pointer transition-all hover:shadow-md",
                  {
                    "ring-2 ring-primary": selectedResumeId === resume.id && isSavedResumeSelected,
                  }
                )}
                onClick={() => onResumeSelect(resume.id)}
              >
                <CardContent className="flex items-center gap-3 p-4">
                  <FileText className="w-8 h-8 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {resume.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Uploaded {resume.uploadedAt.toLocaleDateString()}
                    </p>
                  </div>
                  {selectedResumeId === resume.id && isSavedResumeSelected && (
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
