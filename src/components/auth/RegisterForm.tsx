"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import { RegisterPasswordField } from "@/components/form/RegisterPasswordField";
import { TextField } from "@/components/form/TextField";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldDescription, FieldGroup } from "@/components/ui/field";
import { signUp } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import {
  type RegisterFormValues,
  registerSchema,
} from "@/schema/auth/register";

const DEFAULT_VALUES: RegisterFormValues = {
  fullName: "",
  email: "",
  password: "",
};

export function RegisterForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: DEFAULT_VALUES,
    validators: {
      onSubmit: registerSchema,
      onChange: registerSchema,
    },
    onSubmit: async ({ value }) => {
      const { email, fullName, password } = value;

      try {
        const { error } = await signUp.email({
          email,
          name: fullName,
          password,
        });

        if (error) {
          toast.error(
            error.status === 429
              ? "Too many attempts. Try again in a moment."
              : (error.message ?? "Sign up failed. Try again."),
          );
          return;
        }

        toast.success("Account created");
        router.replace("/dashboard");
      } catch (error) {
        console.error(error);

        toast.error("Internal Error");
      }
    },
  });

  return (
    <div className="mx-auto flex w-full flex-col gap-5 md:max-w-105">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-balance text-foreground max-[375px]:text-2xl md:text-4xl">
          Start Studying Smarter
        </h1>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground max-[375px]:text-xs md:text-base">
          Create your free account and turn your study PDFs into practice
          quizzes.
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
          <form.Field name="fullName">
            {(field) => (
              <TextField
                label="Full Name"
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                field={field}
              />
            )}
          </form.Field>

          <form.Field name="email">
            {(field) => (
              <TextField
                label="Email Address"
                type="email"
                placeholder="you@university.edu"
                autoComplete="email"
                field={field}
              />
            )}
          </form.Field>

          <form.Field name="password">
            {(field) => (
              <RegisterPasswordField label="Password" field={field} />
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
                {isSubmitting ? "Creating Account..." : "Create Free Account"}
              </Button>
            )}
          </form.Subscribe>
        </FieldGroup>
      </form>

      <FieldDescription className="text-center">
        Already have an account?{" "}
        <Link
          href="/login"
          className={cn(
            buttonVariants({ variant: "link", size: "sm" }),
            "h-auto px-1 font-medium",
          )}
          prefetch
        >
          Log In
        </Link>
      </FieldDescription>
    </div>
  );
}
