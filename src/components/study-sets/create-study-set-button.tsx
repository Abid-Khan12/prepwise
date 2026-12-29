import { ReactElement } from "react";

import { cn } from "cn";
import { FolderPlus, Plus } from "lucide-react";

import { AppDialog } from "@/components/shared/app-dialog";
import { StudySetForm } from "@/components/study-sets/forms/study-set-form";
import { Button } from "@/components/ui/button";

export function CreateStudySetButton({
  trigger,
  className,
}: {
  trigger?: ReactElement;
  className?: string;
}) {
  return (
    <AppDialog
      title="Create study set"
      description="Add a title and subject to organize your study material."
      icon={FolderPlus}
      trigger={
        trigger ?? (
          <Button
            size="lg"
            className={cn(
              "transition-transform active:scale-[0.98]",
              className,
            )}
          >
            <Plus
              data-icon="inline-start"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Create Study Set
          </Button>
        )
      }
    >
      <StudySetForm />
    </AppDialog>
  );
}
