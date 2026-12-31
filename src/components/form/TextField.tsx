"use client";

import type { ComponentProps, ReactNode } from "react";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { FieldProperties } from "@/types/types";

type InputFieldProperties = FieldProperties &
  Omit<ComponentProps<"input">, "type"> & { icon?: ReactNode };

export function TextField({
  type = "text",
  placeholder,
  icon,
  className,
  label,
  field,
  ...props
}: InputFieldProperties) {
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  const errorId = `${field.name}-error`;

  return (
    <Field data-invalid={isInvalid} className={cn("gap-1.5", className)}>
      <FieldLabel
        htmlFor={field.name}
        className="text-sm font-medium text-foreground"
      >
        {label}
      </FieldLabel>

      <div className="relative">
        {icon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground"
          >
            {icon}
          </span>
        )}
        <Input
          id={field.name}
          name={field.name}
          type={type}
          placeholder={placeholder}
          value={field.state.value}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? errorId : undefined}
          className={cn(
            "h-10 bg-card px-3.5 text-sm dark:bg-card",
            icon && "pl-9",
            className,
          )}
          {...props}
        />
      </div>

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
