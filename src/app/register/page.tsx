import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/RegisterForm";
import { RegisterShowcasePanel } from "@/components/auth/RegisterShowcasePanel";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export const metadata: Metadata = {
  title: "Create Account — PrepWise",
  description:
    "Create your free PrepWise account to turn lecture PDFs into citation-backed AI answers and practice quizzes.",
};

export default function RegisterPage() {
  return (
    <main className="grid min-h-svh grid-cols-1 bg-background text-foreground lg:grid-cols-2">
      {/* Left Panel: Registration Form */}
      <section className="relative flex flex-col justify-between bg-background px-2 py-4 sm:p-8 lg:p-10 lg:py-7">
        <header className="flex items-center justify-between gap-4">
          <Logo href="/" />
          <ThemeToggle />
        </header>

        <div className="my-auto w-full py-2">
          <RegisterForm />
        </div>

        <footer>
          <p className="text-xs font-medium text-muted-foreground tabular-nums">
            © 2026 PrepWise. All rights reserved.
          </p>
        </footer>
      </section>

      {/* Right Panel: Editorial Showcase (Hidden on Mobile) */}
      <RegisterShowcasePanel />
    </main>
  );
}
