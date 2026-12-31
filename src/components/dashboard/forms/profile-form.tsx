"use client";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import { AvatarGallery } from "@/components/dashboard/avatar-gallery";
import { TextField } from "@/components/form/TextField";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import type { AvatarStyleName} from "@/lib/avatar-options";
import { getAvatarUrl } from "@/lib/avatar-options";
import { profileFormSchema } from "@/schema/auth/account";

type ProfileFormProps = {
  userId: string;
  name: string;
  fieldOfStudy: string;
  avatarStyle: AvatarStyleName;
  onSuccess: () => void;
};

const FIELDS = [
  {
    name: "name",
    label: "Full name",
    autoComplete: "name",
    placeholder: "Jhon Dev",
  },
  {
    name: "fieldOfStudy",
    label: "Field of study",
    autoComplete: "off",
    placeholder: "Computer Science",
  },
] as const;

export function ProfileForm({
  name,
  fieldOfStudy,
  onSuccess,
  avatarStyle,
  userId,
}: ProfileFormProps) {
  const form = useForm({
    defaultValues: { name, fieldOfStudy, avatarStyle },
    validators: { onSubmit: profileFormSchema, onChange: profileFormSchema },
    onSubmit: async ({ value }) => {
      try {
        const { error } = await authClient.updateUser({
          name: value.name.trim(),
          avatarStyle: value.avatarStyle,
          fieldOfStudy: fieldOfStudy,
          image: getAvatarUrl(value.avatarStyle, userId),
        });

        if (error) {
          toast.error(error.message ?? "Couldn't update your account.");
          return;
        }

        toast.success("Profile updated");
        onSuccess();
      } catch {
        toast.error("Couldn't update your profile. Try again.");
      }
    },
  });

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <form
          noValidate
          aria-busy={isSubmitting}
          onSubmit={(event) => {
            event.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field name="avatarStyle">
              {(field) => <AvatarGallery seed={userId} field={field} />}
            </form.Field>
            {FIELDS.map(({ name, label, autoComplete }) => (
              <form.Field key={name} name={name}>
                {(field) => (
                  <TextField
                    label={label}
                    autoComplete={autoComplete}
                    field={field}
                  />
                )}
              </form.Field>
            ))}

            <Button size={"lg"} type="submit" disabled={isSubmitting}>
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
          </FieldGroup>
        </form>
      )}
    </form.Subscribe>
  );
}
