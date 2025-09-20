"use client";
import { useState } from "react";
import { RiskOverview } from "@/components/dashboard/risk-overview";
import { ClausesList } from "@/components/dashboard/clauses-list";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { Disclaimer } from "@/components/dashboard/disclaimer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Clause, ChatMessage } from "@/lib/types";
import { sampleLegalText } from "@/lib/placeholder-data";
import { answerDocumentQuestions } from "@/ai/flows/answer-document-questions";

const sampleClauses: Clause[] = [
  {
    id: "1",
    originalText:
      "The Receiving Party shall hold and maintain the Confidential Information in strictest confidence for the sole and exclusive benefit of the Disclosing Party.",
    summary: "Recipient must keep information strictly confidential.",
    riskLevel: "Low",
    explanation: "Standard confidentiality clause with no unusual provisions.",
  },
  {
    id: "2",
    originalText:
      "This Agreement may be terminated by either party upon thirty (30) days written notice to the other party.",
    summary: "Either party can terminate with 30 days written notice.",
    riskLevel: "Low",
    explanation:
      "A standard and clear termination clause that provides a reasonable notice period.",
  },
  {
    id: "3",
    originalText:
      "The Receiving Party agrees to indemnify and hold harmless the Disclosing Party from any and all losses, damages, claims, or liabilities incurred or suffered by the Disclosing Party as a result of any breach of this Agreement by the Receiving Party.",
    summary:
      "Recipient must cover all losses for the Discloser if the agreement is breached.",
    riskLevel: "High",
    explanation:
      "This is a one-sided indemnification clause that places all financial risk on the receiving party for any breach, which can be very costly.",
  },
  {
    id: "4",
    originalText:
      "This Agreement shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of laws principles.",
    summary: "The agreement is governed by California law.",
    riskLevel: "Medium",
    explanation:
      "Governing law is standard, but California law can be complex and may favor one party over the other depending on the context. This should be reviewed by legal counsel.",
  },
];

export default function AnalysisPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [documentText] = useState(sampleLegalText);
  const [clauses] = useState<Clause[]>(sampleClauses);
  const [analysisSummary] = useState(
    "The analysis of your document is complete. This summary provides a high-level overview of the key findings. Below you will find a detailed breakdown of each clause and its associated risk level. The bar chart on the right visualizes the distribution of risks across all clauses."
  );

  const handleSendMessage = async (input: string) => {
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    const assistantTypingMessage: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: "assistant",
      content: "...",
    };
    setMessages((prev) => [...prev, assistantTypingMessage]);

    try {
      const result = await answerDocumentQuestions({ documentText, question: input });
      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: result.answer,
        references: result.references,
      };
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessage.id ? assistantMessage : msg
        )
      );
    } catch (error) {
       const errorMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      };
       setMessages((prev) =>
        prev.map((msg) => (msg.id === errorMessage.id ? errorMessage : msg))
      );
    }
  };

  const handleReset = () => {
    setMessages([]);
  }

  return (
    <div className="flex-1 items-start grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 md:p-6">
      {/* Left Column: Document Preview */}
      <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
         <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Document Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-12rem)]">
              {/* The A4 aspect ratio is best handled by controlling the width of this column.
                  We are making it wider. For a true A4 feel, specific CSS would be needed,
                  but this gives more space for readability. */}
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap p-4 bg-muted/50 rounded-md font-sans">
                {documentText}
              </pre>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Middle Column: Analysis */}
      <main className="lg:col-span-4 xl:col-span-5 space-y-6 pb-6">
        <Card>
          <CardHeader>
            <CardTitle>Analysis Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{analysisSummary}</p>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                     <ClausesList clauses={clauses} />
                </div>
                <div className="md:col-span-1">
                     <RiskOverview clauses={clauses} />
                </div>
            </CardContent>
        </Card>

        <Disclaimer />
      </main>

      {/* Right Column: Chat */}
      <aside className="sticky top-20 hidden md:block lg:col-span-3 xl:col-span-3">
        <ChatPanel messages={messages} onSendMessage={handleSendMessage} onReset={handleReset} />
      </aside>
    </div>
  );
}
