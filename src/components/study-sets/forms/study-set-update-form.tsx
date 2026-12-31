import { useForm } from "@tanstack/react-form-nextjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import { TextField } from "@/components/form/TextField";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import type { StudySetListItem } from "@/hooks/use-study-sets";
import { api } from "@/lib/axios-client";
import {
  type UpdateStudySetInput,
  updateStudySetSchema,
} from "@/schema/study-set/update";
import type { StudySet } from "@/types/types";

export function StudySetUpdateForm({
  onSuccess,
  studySet,
}: {
  onSuccess: () => void;
  studySet: Omit<StudySetListItem, "mastery" | "pdfCount" | "updatedAt" | "">;
}) {
  const queryClient = useQueryClient();
  const { mutate, isPending: isSubmitting } = useMutation({
    mutationFn: async (payload: UpdateStudySetInput) => {
      const { data } = await api.patch<{ studySet: StudySet }>(
        `/study-sets/${studySet.id}`,
        payload,
      );

      return data.studySet;
    },
  });

  const form = useForm({
    defaultValues: {
      title: studySet.title,
      subject: studySet.subject,
      courseCode: studySet.courseCode ?? "",
    },
    validators: {
      onSubmit: updateStudySetSchema,
      onChange: updateStudySetSchema,
    },
    onSubmit: ({ value }) => {
      mutate(
        { ...value },
        {
          onSuccess: () => {
            toast.success("Study set updated");
            onSuccess();
            return queryClient.invalidateQueries({ queryKey: ["study-sets"] });
          },
          onError: (error) => {
            const message = isAxiosError<{ message?: string }>(error)
              ? error.response?.data?.message
              : undefined;

            toast.error(message ?? "Couldn't update the study set. Try again.");
          },
        },
      );
    },
  });

  return (
    <form
      aria-busy={isSubmitting}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <FieldGroup className="gap-4">
        <form.Field name="title">
          {(field) => (
            <TextField
              label="Title"
              placeholder="e.g. Midterm Revision: Reaction Mechanisms"
              field={field}
            />
          )}
        </form.Field>

        <form.Field name="subject">
          {(field) => (
            <TextField
              label="Subject"
              placeholder="e.g. Organic Chemistry"
              field={field}
            />
          )}
        </form.Field>

        <form.Field name="courseCode">
          {(field) => (
            <TextField
              label="Course code (optional)"
              placeholder="e.g. CHEM-202"
              field={field}
            />
          )}
        </form.Field>

        <div className="flex flex-col-reverse gap-3 sm:-mx-4 sm:-mb-4 sm:flex-row sm:justify-end sm:rounded-b-xl sm:border-t sm:bg-muted/50 sm:p-4">
          <DialogClose
            render={
              <Button
                disabled={isSubmitting}
                variant="outline"
                className={"max-sm:hidden"}
              />
            }
          >
            Cancel
          </DialogClose>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="transition-transform active:scale-[0.98]"
          >
            {isSubmitting && (
              <Loader
                data-icon="inline-start"
                className="animate-spin"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
            {isSubmitting ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
