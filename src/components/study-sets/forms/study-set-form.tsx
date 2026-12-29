import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader } from "lucide-react";

import { TextField } from "@/components/form/TextField";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { DrawerClose } from "@/components/ui/drawer";
import { FieldGroup } from "@/components/ui/field";
import {
  type CreateStudySetInput,
  createStudySetSchema,
} from "@/schema/study-set/create";

const defaultValues: CreateStudySetInput = {
  title: "",
  courseCode: "",
  subject: "",
};

export function StudySetForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: createStudySetSchema,
      onChange: createStudySetSchema,
    },
    onSubmit: async ({ value }) => {
      console.table(value);
    },
  });

  return (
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

        <form.Subscribe
          selector={(state) => ({ isSubmitting: state.isSubmitting })}
        >
          {({ isSubmitting }) => (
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
          )}
        </form.Subscribe>
      </FieldGroup>
    </form>
  );
}
