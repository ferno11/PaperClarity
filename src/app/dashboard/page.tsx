"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { DocumentUpload } from "@/components/dashboard/document-upload";
import { ClausesList } from "@/components/dashboard/clauses-list";
import { RiskOverview } from "@/components/dashboard/risk-overview";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { Disclaimer } from "@/components/dashboard/disclaimer";
import { sampleLegalText } from "@/lib/placeholder-data";
import { summarizeLegalClause } from "@/ai/flows/summarize-legal-clauses";
import { assessClauseRiskLevel } from "@/ai/flows/assess-clause-risk-level";
import { answerDocumentQuestions } from "@/ai/flows/answer-document-questions";
import type { Clause, ChatMessage } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const [clauses, setClauses] = useState<Clause[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [documentText, setDocumentText] = useState("");
  const { toast } = useToast();

  const handleProcessDocument = async () => {
    setIsProcessing(true);
    setClauses([]);
    setChatMessages([]);
    setDocumentText(sampleLegalText);

    try {
      const extractedClauses = sampleLegalText
        .split("Clause ")
        .filter(Boolean)
        .map((c) => "Clause " + c.trim());

      const processedClauses = await Promise.all(
        extractedClauses.map(async (clauseText, index) => {
          try {
            const [summaryResult, riskResult] = await Promise.all([
              summarizeLegalClause({ clauseText }),
              assessClauseRiskLevel({
                clauseText,
                documentContext: "This is a standard Non-Disclosure Agreement.",
              }),
            ]);
            return {
              id: `clause-${index + 1}`,
              originalText: clauseText,
              summary: summaryResult.summary,
              riskLevel: riskResult.riskLevel,
              explanation: riskResult.explanation,
            };
          } catch (e) {
            console.error("Error processing a clause:", e);
            return {
              id: `clause-${index + 1}`,
              originalText: clauseText,
              summary: "Could not generate summary.",
              riskLevel: "Unknown",
              explanation: "An error occurred during risk assessment.",
            } as Clause;
          }
        })
      );

      setClauses(processedClauses);
    } catch (error) {
      console.error("Error processing document:", error);
      toast({
        title: "Processing Failed",
        description: "There was an error analyzing the document.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    const newUserMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: message,
    };
    setChatMessages((prev) => [...prev, newUserMessage]);

    try {
      const result = await answerDocumentQuestions({
        documentText: documentText,
        question: message,
      });

      const newAiMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: result.answer,
        references: result.references,
      };
      setChatMessages((prev) => [...prev, newAiMessage]);
    } catch (error) {
      console.error("Error getting answer:", error);
      const errorAiMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "Sorry, I encountered an error trying to answer your question.",
      };
      setChatMessages((prev) => [...prev, errorAiMessage]);
    }
  };

  if (isProcessing) {
    return (
      <div className="flex h-[80vh] w-full flex-col items-center justify-center gap-4 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h2 className="text-2xl font-semibold">Analyzing your document...</h2>
        <p className="max-w-md text-muted-foreground">
          This may take a moment. We're extracting clauses, generating
          summaries, and assessing risks.
        </p>
      </div>
    );
  }

  if (clauses.length === 0) {
    return (
      <div className="flex h-[80vh] w-full flex-col items-center justify-center text-center">
        <DocumentUpload onProcessDocument={handleProcessDocument} />
        <Disclaimer />
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <ClausesList clauses={clauses} />
        </div>
        <div className="lg:col-span-3 lg:flex lg:flex-col lg:gap-4">
          <RiskOverview clauses={clauses} />
          <ChatPanel
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            onReset={() => {
              setClauses([]);
              setChatMessages([]);
            }}
          />
        </div>
      </div>
      <Disclaimer />
    </>
  );
}
