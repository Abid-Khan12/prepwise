import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { AppStoreProvider } from "@/components/providers/AppStoreProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "PrepWise — AI Exam Prep & Practice Quizzes",
  description:
    "Upload lecture PDFs, chat with an AI tutor that cites exact pages, and generate practice quizzes to track mastery before exams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn("h-full antialiased", inter.variable, "font-sans")}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <AppStoreProvider>
              <TooltipProvider>
                <QueryProvider>{children}</QueryProvider>
              </TooltipProvider>
            </AppStoreProvider>
          </MotionProvider>
          <Toaster
            richColors
            position="top-right"
            closeButton
            toastOptions={{ duration: 2000 }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
