"use client";

import type { ChangeEventHandler, FocusEventHandler, ReactNode } from "react";

import { AnimatePresence, m } from "motion/react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { errorFadeVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface TextFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "url";
  placeholder?: string;
  icon?: ReactNode;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  error?: string;
  autoComplete?: string;
  disabled?: boolean;
  className?: string;
}

export function TextField({
  label,
  name,
  type = "text",
  placeholder,
  icon,
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
  disabled,
  className,
}: TextFieldProps) {
  const hasError = Boolean(error);
  const errorId = `${name}-error`;

  return (
    <Field
      data-invalid={hasError || undefined}
      className={cn("gap-1.5", className)}
    >
      <FieldLabel
        htmlFor={name}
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
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={cn(
            "h-10 bg-card px-3.5 text-sm dark:bg-card",
            icon && "pl-9",
          )}
        />
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <m.p
            key={error}
            id={errorId}
            role="alert"
            variants={errorFadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-xs font-medium text-destructive"
          >
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </Field>
  );
}
