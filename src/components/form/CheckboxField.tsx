"use client";

import type { ReactNode } from "react";

import { AnimatePresence, m } from "motion/react";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { errorFadeVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface CheckboxFieldProps {
  label: ReactNode;
  name: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function CheckboxField({
  label,
  name,
  checked,
  onCheckedChange,
  error,
  disabled,
  className,
}: CheckboxFieldProps) {
  const hasError = Boolean(error);
  const errorId = `${name}-error`;

  return (
    <Field
      data-invalid={hasError || undefined}
      className={cn("gap-1.5", className)}
    >
      <div className="flex items-center gap-2.5">
        <Checkbox
          id={name}
          name={name}
          checked={checked}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          onCheckedChange={(val) => onCheckedChange(val === true)}
        />
        <Label
          htmlFor={name}
          className="cursor-pointer text-sm font-normal text-muted-foreground"
        >
          {label}
        </Label>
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
