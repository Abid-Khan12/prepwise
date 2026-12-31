import { useState } from "react";
import Link from "next/link";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { AppDialog } from "@/components/shared/app-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import type { StudySetListItem } from "@/hooks/use-study-sets";
import { api } from "@/lib/axios-client";
import { cn } from "@/lib/utils";

import { StudySetUpdateForm } from "./forms/study-set-update-form";

type StudySetItemProps = {
  studySet: StudySetListItem;
  isList: boolean;
};

export function StudySetItem({ studySet, isList }: StudySetItemProps) {
  const queryClient = useQueryClient();
  const [openDialog, setOpenDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const { id, title, subject, courseCode, pdfCount, mastery, updatedAt } =
    studySet;
  const { isPending, mutate } = useMutation({
    mutationFn: (id: string) => api.delete(`/study-sets/${id}`),
  });

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/40",
        !isList && "min-h-52",
      )}
    >
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="px-0">
            {subject}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">
            {courseCode}
          </span>
        </div>
        <h2 className="truncate font-semibold group-hover:text-primary">
          <Link
            href={`/dashboard/study-sets/${id}`}
            className="after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h2>
        <p className="text-xs text-muted-foreground">
          {pdfCount} PDF{pdfCount === 1 ? "" : "s"} · Updated{" "}
          {new Date(updatedAt).toLocaleDateString()}
        </p>
      </div>

      <div className={cn("w-full space-y-1.5 text-xs")}>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Mastery</span>
          <span className="font-semibold text-success">{mastery}%</span>
        </div>
        <Progress value={mastery} />
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Actions for ${title}`}
              className="absolute top-4 right-4 z-10"
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="absolute top-3 right-3 w-44"
        >
          <DropdownMenuItem
            render={<Link href={`/dashboard/study-sets/${id}`} />}
          >
            <ArrowRight aria-hidden="true" />
            Open workspace
          </DropdownMenuItem>
          <DropdownMenuItem
            closeOnClick={false}
            onClick={() => setOpenEditDialog(!openEditDialog)}
          >
            <Pencil aria-hidden="true" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            closeOnClick={false}
            onClick={() => setOpenDialog(!openDialog)}
          >
            <Trash2 aria-hidden="true" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        onConfirm={() => {
          mutate(id, {
            onSuccess: () => {
              toast.success("Study set deleted");

              return queryClient.invalidateQueries({
                queryKey: ["study-sets"],
              });
            },
            onError: () =>
              toast.error("Couldn't delete the study set. Try again."),
            onSettled: () => setOpenDialog(false),
          });
        }}
        open={openDialog}
        onOpenChange={setOpenDialog}
        loading={isPending}
      />
      <AppDialog
        open={openEditDialog}
        onOpenChange={setOpenEditDialog}
        title="Edit study set"
        description="Update the title, subject or course code."
        icon={Pencil}
      >
        <StudySetUpdateForm
          studySet={studySet}
          onSuccess={() => setOpenEditDialog(false)}
        />
      </AppDialog>
    </article>
  );
}
