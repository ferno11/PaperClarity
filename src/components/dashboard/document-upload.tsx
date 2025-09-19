"use client";

import { FileUp } from "lucide-react";
import { Button } from "../ui/button";

type DocumentUploadProps = {
  onProcessDocument: (file?: File) => void;
};

export function DocumentUpload({ onProcessDocument }: DocumentUploadProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-card p-8 text-center sm:p-12">
      <div className="mb-4 rounded-full border-8 border-secondary bg-secondary-foreground/5 p-4">
        <FileUp className="h-10 w-10 text-primary" />
      </div>
      <h3 className="mb-2 text-xl font-semibold sm:text-2xl">
        Upload Your Legal Document
      </h3>
      <p className="mb-6 max-w-sm text-sm text-muted-foreground sm:text-base">
        Drag and drop a PDF or DOCX file here, or click to select a file to
        begin analysis.
      </p>
      <div className="flex flex-col items-center gap-4">
        <Button onClick={() => onProcessDocument()} size="lg" disabled>
          Upload Document (Coming Soon)
        </Button>
        <Button
          variant="link"
          className="text-primary"
          onClick={() => onProcessDocument()}
        >
          Or use a sample document
        </Button>
      </div>
    </div>
  );
}
