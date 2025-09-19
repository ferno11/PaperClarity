import { AuthForm } from "@/components/auth/auth-form";
import { Logo } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full bg-gradient-to-br from-background to-muted/40">
      <div className="hidden lg:flex lg:w-1/2 flex-col items-start justify-center p-12 text-foreground">
        <div className="flex items-center gap-3 mb-4">
          <Logo className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold text-primary">Paper Clarity</h1>
        </div>
        <p className="text-2xl font-light">
          AI-powered clarity for your clauses.
        </p>
        <p className="mt-8 max-w-md text-muted-foreground">
          Upload your legal documents and let our AI provide easy-to-understand summaries, risk assessments, and answers to your questions. Transform complex contracts into clear, actionable insights.
        </p>
      </div>
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center p-4 sm:p-6">
        <Card className="w-full max-w-md shadow-2xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-xl font-normal text-muted-foreground">
              Sign in to get started
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AuthForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
