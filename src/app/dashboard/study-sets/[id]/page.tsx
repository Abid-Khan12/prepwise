import { Suspense } from "react";
import type { Metadata } from "next";

import { StudyWorkspaceClient } from "@/components/workspace/StudyWorkspaceClient";

export const metadata: Metadata = {
  title: "Study Workspace — PrepWise",
  description:
    "Chat with your AI tutor, inspect PDF citations, and take practice quizzes in one focused workspace.",
};

export default async function StudyWorkspacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading workspace...
        </div>
      }
    >
      <StudyWorkspaceClient studySetId={id} />
    </Suspense>
  );
}
