"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import { CheckboxField } from "@/components/form/CheckboxField";
import { PasswordField } from "@/components/form/PasswordField";
import { TextField } from "@/components/form/TextField";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { signIn } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { type LoginFormValues, loginSchema } from "@/schema/auth/login";

const DEFAULT_VALUES: LoginFormValues = {
  email: "",
  password: "",
  rememberMe: true,
};

export function LoginForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: DEFAULT_VALUES,
    validators: {
      onSubmit: loginSchema,
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      const { email, password, rememberMe } = value;

      try {
        const { error } = await signIn.email({
          email,
          password,
          rememberMe,
        });

        if (error) {
          toast.error(
            error.status === 429
              ? "Too many attempts. Try again in a moment."
              : (error.message ?? "Login failed. Try again."),
          );
          return;
        }

        toast.success("Logged in successfully");
        router.replace("/dashboard");
      } catch (error) {
        console.error(error);

        toast.error("Internal Error");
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
                type="email"
                placeholder="you@university.edu"
                autoComplete="off"
                field={field}
              />
            )}
          </form.Field>

          <form.Field name="password">
            {(field) => (
              <PasswordField
                label="Password"
                placeholder="Enter your password"
                autoComplete="current-password"
                field={field}
              />
            )}
          </form.Field>

          <form.Field name="rememberMe">
            {(field) => <CheckboxField label="Remember Me" field={field} />}
          </form.Field>

          <form.Subscribe
            selector={(state) => ({ isSubmitting: state.isSubmitting })}
          >
            {({ isSubmitting }) => (
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full transition-transform active:scale-[0.98]"
              >
                {isSubmitting && (
                  <Loader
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
          prefetch
        >
          Create Free Account
        </Link>
      </p>
    </div>
  );
}
