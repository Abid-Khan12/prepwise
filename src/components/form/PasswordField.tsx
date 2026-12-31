"use client";

import type { ComponentProps} from "react";
import { useState } from "react";

import { Eye, EyeOff } from "lucide-react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { FieldProperties } from "@/types/types";

type PasswordFieldProperties = FieldProperties &
  Omit<ComponentProps<"input">, "type" | "autoComplete"> & {
    autoComplete?: "current-password" | "new-password";
  };

export function PasswordField({
  label,
  placeholder,
  className,
  field,
  ...props
}: PasswordFieldProperties) {
  const [visible, setVisible] = useState(false);
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  const errorId = `${field.name}-error`;

  return (
    <Field
      data-invalid={isInvalid || undefined}
      className={cn("gap-1.5", className)}
    >
      <FieldLabel
        htmlFor={field.name}
        className="text-sm font-medium text-foreground"
      >
        {label}
      </FieldLabel>

      <div className="relative">
        <Input
          id={field.name}
          name={field.name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={field.state.value}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? errorId : undefined}
          className={cn(
            "h-10 bg-card pr-10 pl-3.5 text-sm dark:bg-card",
            className,
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {visible ? (
            <EyeOff className="size-4" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Eye className="size-4" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
