"use client";

import { PasswordField } from "@/components/form/PasswordField";
import { cn } from "@/lib/utils";
import type { FieldProperties } from "@/types/types";

export interface RegisterPasswordFieldProps extends FieldProperties {
  disabled?: boolean;
  className?: string;
}

interface PasswordStrength {
  level: 0 | 1 | 2 | 3;
  label: string;
  barClass: string;
  textClass: string;
}

function getPasswordStrength(value: string): PasswordStrength {
  if (!value) {
    return {
      level: 0,
      label: "Min 8 characters",
      barClass: "bg-border",
      textClass: "text-muted-foreground",
    };
  }

  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Za-z]/.test(value) && /[0-9]/.test(value)) score += 1;
  if (value.length >= 10 && /[^A-Za-z0-9]/.test(value)) score += 1;

  if (score <= 1) {
    return {
      level: 1,
      label: "Weak",
      barClass: "bg-destructive",
      textClass: "text-destructive",
    };
  }

  if (score === 2) {
    return {
      level: 2,
      label: "Fair",
      barClass: "bg-highlight",
      textClass: "text-highlight",
    };
  }

  return {
    level: 3,
    label: "Strong",
    barClass: "bg-success",
    textClass: "text-success",
  };
}

const STRENGTH_BARS = [1, 2, 3] as const;

export function RegisterPasswordField({
  label = "Password",
  field,
  placeholder = "Create a password",
  disabled,
  className,
}: RegisterPasswordFieldProps) {
  const value = typeof field.state.value === "string" ? field.state.value : "";
  const strength = getPasswordStrength(value);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <PasswordField
        label={label}
        field={field}
        placeholder={placeholder}
        autoComplete="new-password"
        disabled={disabled}
      />

      <div className="flex items-center gap-2.5" aria-live="polite">
        <div className="grid flex-1 grid-cols-3 gap-1.5">
          {STRENGTH_BARS.map((bar) => (
            <span
              key={bar}
              className={cn(
                "h-1 rounded-full transition-colors duration-200",
                bar <= strength.level ? strength.barClass : "bg-border",
              )}
            />
          ))}
        </div>
        <span
          className={cn(
            "shrink-0 text-xs font-medium tabular-nums transition-colors duration-200",
            strength.textClass,
          )}
        >
          {strength.label}
        </span>
      </div>
    </div>
  );
}
