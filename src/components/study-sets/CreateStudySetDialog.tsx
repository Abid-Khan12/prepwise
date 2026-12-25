"use client";

import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { SelectField } from "@/components/form/SelectField";
import { TextField } from "@/components/form/TextField";
import { useAppStore } from "@/components/providers/AppStoreProvider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import {
  createStudySetRequest,
  renameStudySetRequest,
} from "@/lib/services/study-sets";
import {
  type CreateStudySetFormValues,
  createStudySetSchema,
  SUBJECT_OPTIONS,
} from "@/schema/study-set/create";
import type { StudySet } from "@/types/types";

export interface CreateStudySetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingSet?: StudySet | null;
}

export function CreateStudySetDialog({
  open,
  onOpenChange,
  editingSet,
}: CreateStudySetDialogProps) {
  const router = useRouter();
  const { createStudySet, renameStudySet } = useAppStore();
  const isEditing = Boolean(editingSet);

  const defaultValues: CreateStudySetFormValues = {
    title: editingSet?.title ?? "",
    courseCode: editingSet?.courseCode ?? "",
    subject: editingSet?.subject ?? "Biology",
  };

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: createStudySetSchema,
    },
    onSubmit: async ({ value }) => {
      if (isEditing && editingSet) {
        const res = await renameStudySetRequest(editingSet.id, value.title);
        if (res.success) {
          renameStudySet(editingSet.id, value.title);
          toast.success(res.message);
          onOpenChange(false);
        } else {
          toast.error(res.message);
        }
        return;
      }

      const res = await createStudySetRequest(value);
      if (res.success) {
        const created = createStudySet({
          title: value.title,
          courseCode: value.courseCode,
          subject: value.subject,
        });
        toast.success(res.message);
        form.reset();
        onOpenChange(false);
        router.push(`/study-sets/${created.id}`);
      } else {
        toast.error(res.message);
      }
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Rename Study Set" : "Create Study Set"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the title of this study set."
              : "Organize your lecture PDFs, AI tutor chats, and quizzes in one workspace."}
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
        >
          <FieldGroup className="gap-4">
            <form.Field name="title">
              {(field) => (
                <TextField
                  label="Study Set Title"
                  type="text"
                  placeholder="e.g. Organic Chemistry II"
                  field={field}
                />
              )}
            </form.Field>

            {!isEditing && (
              <>
                <form.Field name="courseCode">
                  {(field) => (
                    <TextField
                      label="Course Code"
                      type="text"
                      placeholder="e.g. CHEM-202"
                      field={field}
                    />
                  )}
                </form.Field>

                <form.Field name="subject">
                  {(field) => (
                    <SelectField
                      label="Subject"
                      placeholder="Select a subject"
                      options={SUBJECT_OPTIONS}
                      field={field}
                    />
                  )}
                </form.Field>
              </>
            )}

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <form.Subscribe
                selector={(state) => ({ isSubmitting: state.isSubmitting })}
              >
                {({ isSubmitting }) => (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="transition-transform active:scale-[0.98]"
                  >
                    {isSubmitting && (
                      <Loader2
                        data-icon="inline-start"
                        className="animate-spin"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                    {isEditing
                      ? isSubmitting
                        ? "Saving..."
                        : "Save Changes"
                      : isSubmitting
                        ? "Creating..."
                        : "Create Study Set"}
                  </Button>
                )}
              </form.Subscribe>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
