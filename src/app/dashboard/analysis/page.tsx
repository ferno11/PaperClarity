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
    <div className="flex-1 items-start md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:gap-6">
      {/* Left Column: Document Preview */}
      <div className="hidden lg:col-span-1 xl:col-span-1 lg:block">
         <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Document Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-12rem)]">
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap p-4 bg-muted/50 rounded-md">
                {documentText}
              </pre>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Middle Column: Analysis */}
      <main className="lg:col-span-2 xl:col-span-2 space-y-6 pb-6">
        <RiskOverview clauses={clauses} />
        <ClausesList clauses={clauses} />
        <Disclaimer />
      </main>

      {/* Right Column: Chat */}
      <aside className="sticky top-20 hidden md:block lg:col-span-1 xl:col-span-2">
        <ChatPanel messages={messages} onSendMessage={handleSendMessage} onReset={handleReset} />
      </aside>
    </div>
  );
}
