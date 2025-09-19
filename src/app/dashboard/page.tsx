"use client";

import { DocumentUpload } from "@/components/dashboard/document-upload";
import { RecentDocuments } from "@/components/dashboard/recent-documents";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Upload a new document or review a recent analysis.
        </p>
      </div>
      <DocumentUpload onProcessDocument={() => {}} />
      <RecentDocuments />
    </div>
  );
}
