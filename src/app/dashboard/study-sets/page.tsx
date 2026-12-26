import { Suspense } from "react";
import type { Metadata } from "next";

import { StudySetsDirectory } from "@/components/study-sets/StudySetsDirectory";

export const metadata: Metadata = {
  title: "My Study Sets — PrepWise",
  description:
    "Organize your uploaded lecture PDFs, AI tutor chats, and practice quizzes across all your courses.",
};

export default function StudySetsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-7xl p-6 text-sm text-muted-foreground">
          Loading study sets...
        </div>
      }
    >
      <StudySetsDirectory />
    </Suspense>
  );
}
