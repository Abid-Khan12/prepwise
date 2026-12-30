import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form-nextjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import { TextField } from "@/components/form/TextField";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { DrawerClose } from "@/components/ui/drawer";
import { FieldGroup } from "@/components/ui/field";
import { api } from "@/lib/axios-client";
import {
  type CreateStudySetInput,
  createStudySetSchema,
} from "@/schema/study-set/create";
import { StudySet } from "@/types/types";

const defaultValues: CreateStudySetInput = {
  title: "",
  courseCode: "",
  subject: "",
};

export function StudySetForm({ onSuccess }: { onSuccess: () => void }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { mutate, isPending: isSubmitting } = useMutation({
    mutationFn: async (payload: CreateStudySetInput) => {
      const { data } = await api.post<{ studySet: StudySet }>(
        "/study-sets",
        payload,
      );

      return data.studySet;
    },
  });

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: createStudySetSchema,
      onChange: createStudySetSchema,
    },
    onSubmit: ({ value }) => {
      mutate(
        { ...value },
        {
          onSuccess: (data) => {
            toast.success("Study set created");
            onSuccess();
            router.push(`/dashboard/study-sets/${data.id}`);
            return queryClient.invalidateQueries({ queryKey: ["study-sets"] });
          },
          onError: (error) => {
            const message = isAxiosError<{ message?: string }>(error)
              ? error.response?.data?.message
              : undefined;

            toast.error(message ?? "Couldn't create the study set. Try again.");
          },
        },
      );
    },
  });

  return (
    <form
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
          <DrawerClose
            data-close
            render={
              <Button
                disabled={isSubmitting}
                variant="outline"
                className={"sm:hidden"}
              />
            }
          >
            Cancel
          </DrawerClose>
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
            {isSubmitting ? "Creating..." : "Create study set"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
