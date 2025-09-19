import { AuthForm } from "@/components/auth/auth-form";
import { Logo } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full bg-[linear-gradient(180deg,_#5E00FF_0%,_#000000_100%)]">
      <div className="hidden lg:flex lg:w-1/2 flex-col items-start justify-center p-12 text-white">
        <div className="flex items-center gap-4 mb-6">
          <Logo className="h-14 w-14 text-white" />
          <h1 className="text-5xl font-bold">Paper Clarity</h1>
        </div>
        <p className="text-3xl font-light mb-8">
          AI-powered clarity for your clauses.
        </p>
        <p className="mt-8 max-w-xl text-lg text-gray-300 leading-relaxed">
          Upload your legal documents and let our AI provide easy-to-understand summaries, risk assessments, and answers to your questions. Transform complex contracts into clear, actionable insights.
        </p>
      </div>
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center p-4 sm:p-6">
        <div className="flex items-center gap-4 mb-6 lg:hidden">
          <Logo className="h-12 w-12 text-white" />
          <h1 className="text-4xl font-bold text-white">Paper Clarity</h1>
        </div>
        <Card className="w-full max-w-md shadow-2xl bg-card/80 backdrop-blur-sm border-white/10">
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
