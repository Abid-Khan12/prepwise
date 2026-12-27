"use client";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import { PasswordField } from "@/components/form/PasswordField";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";
import { passwordFormSchema } from "@/schema/auth/account";

const FIELDS = [
  {
    name: "currentPassword",
    label: "Current password",
    autoComplete: "current-password",
  },
  { name: "newPassword", label: "New password", autoComplete: "new-password" },
  {
    name: "confirmPassword",
    label: "Confirm new password",
    autoComplete: "new-password",
  },
] as const;

export function PasswordForm({ onSuccess }: { onSuccess: () => void }) {
  const form = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validators: { onSubmit: passwordFormSchema, onChange: passwordFormSchema },
    onSubmit: async ({ value }) => {
      try {
        const { error } = await authClient.changePassword({
          currentPassword: value.currentPassword,
          newPassword: value.newPassword,
          revokeOtherSessions: true,
        });

        if (error) {
          toast.error(error.message ?? "Couldn't change your password.");
          return;
        }

        toast.success("Password changed");
        onSuccess();
      } catch {
        toast.error("Network error. Check your connection.");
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
            {FIELDS.map(({ name, label, autoComplete }) => (
              <form.Field key={name} name={name}>
                {(field) => (
                  <PasswordField
                    label={label}
                    autoComplete={autoComplete}
                    field={field}
                    placeholder="********"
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
              {isSubmitting ? "Updating..." : "Change password"}
            </Button>
          </FieldGroup>
        </form>
      )}
    </form.Subscribe>
  );
}
