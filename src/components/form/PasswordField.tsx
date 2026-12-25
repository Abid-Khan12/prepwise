"use client";

import {
  type ChangeEventHandler,
  type FocusEventHandler,
  useState,
} from "react";

import { Eye, EyeOff } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { errorFadeVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface PasswordFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  error?: string;
  autoComplete?: string;
  disabled?: boolean;
  className?: string;
}

export function PasswordField({
  label,
  name,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
  disabled,

  className,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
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
        <Input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={cn(
            "h-10 bg-card pr-10 pl-3.5 text-sm dark:bg-card",
            hasError &&
              "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30",
          )}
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
