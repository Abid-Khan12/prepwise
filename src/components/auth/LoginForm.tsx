"use client";

import Link from "next/link";

import { useForm } from "@tanstack/react-form";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { CheckboxField } from "@/components/form/CheckboxField";
import { PasswordField } from "@/components/form/PasswordField";
import { TextField } from "@/components/form/TextField";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { loginUser } from "@/lib/services/auth";
import { cn } from "@/lib/utils";
import { type LoginFormValues, loginSchema } from "@/schema/auth/login";

function getFieldError(errors: ReadonlyArray<unknown>): string | undefined {
  const first = errors[0];
  if (typeof first === "string") {
    return first;
  }
  if (
    first &&
    typeof first === "object" &&
    "message" in first &&
    typeof first.message === "string"
  ) {
    return first.message;
  }
  return undefined;
}

const DEFAULT_VALUES: LoginFormValues = {
  email: "",
  password: "",
  rememberMe: true,
};

export function LoginForm() {
  const form = useForm({
    defaultValues: DEFAULT_VALUES,
    validators: {
      onSubmit: loginSchema,
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      const response = await loginUser(value);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    },
  });

  return (
    <div className="mx-auto flex w-full max-w-100 flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Welcome Back!
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          Pick up where you left off and keep preparing for your exams.
        </p>
      </div>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
      >
        <FieldGroup className="gap-4">
          <form.Field name="email">
            {(field) => (
              <TextField
                label="Email Address"
                name={field.name}
                type="email"
                placeholder="you@university.edu"
                autoComplete="off"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                error={getFieldError(field.state.meta.errors)}
              />
            )}
          </form.Field>

          <form.Field name="password">
            {(field) => (
              <PasswordField
                label="Password"
                name={field.name}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                error={getFieldError(field.state.meta.errors)}
              />
            )}
          </form.Field>

          <form.Field name="rememberMe">
            {(field) => (
              <CheckboxField
                label="Remember Me"
                name={field.name}
                checked={field.state.value}
                onCheckedChange={field.handleChange}
                error={getFieldError(field.state.meta.errors)}
              />
            )}
          </form.Field>

          <form.Subscribe
            selector={(state) => ({ isSubmitting: state.isSubmitting })}
          >
            {({ isSubmitting }) => (
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="min-h-11 w-full transition-transform active:scale-[0.98]"
              >
                {isSubmitting && (
                  <Loader2
                    data-icon="inline-start"
                    className="animate-spin"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
                {isSubmitting ? "Signing In..." : "Sign In"}
              </Button>
            )}
          </form.Subscribe>
        </FieldGroup>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        New to PrepWise?{" "}
        <Link
          href="/register"
          className={cn(
            buttonVariants({ variant: "link", size: "sm" }),
            "h-auto px-1 font-medium",
          )}
        >
          Create Free Account
        </Link>
      </p>
    </div>
  );
}
