import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/LoginForm";
import { LoginShowcasePanel } from "@/components/auth/LoginShowcasePanel";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export const metadata: Metadata = {
  title: "Sign In — PrepWise",
  description:
    "Sign in to PrepWise to continue reviewing your lecture PDFs, AI tutor explanations, and practice quizzes.",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 bg-background text-foreground lg:grid-cols-2">
      {/* Left Panel: Auth Form */}
      <section className="flex flex-col justify-between bg-background px-2 py-4 sm:p-8 lg:p-10 lg:py-7">
        <header className="flex items-center justify-between gap-4">
          <Logo href="/" />
          <ThemeToggle />
        </header>

        <div className="my-auto py-8">
          <LoginForm />
        </div>

        <footer>
          <p className="text-xs font-medium text-muted-foreground tabular-nums">
            © 2026 PrepWise. All rights reserved.
          </p>
        </footer>
      </section>

      {/* Right Panel: Editorial Showcase (Hidden on Mobile) */}
      <LoginShowcasePanel />
    </main>
  );
}
