"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { FieldProperties } from "@/types/types";

export interface SelectOption {
  value: string;
  label: string;
}

type SelectFieldProperties = FieldProperties & {
  options: readonly SelectOption[];
  disabled?: boolean;
  className?: string;
};

export function SelectField({
  label,
  placeholder = "Select an option",
  options,
  disabled,
  className,
  field,
}: SelectFieldProperties) {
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

      <Select
        value={field.state.value}
        disabled={disabled}
        onValueChange={(nextValue) => {
          if (typeof nextValue === "string") {
            field.handleChange(nextValue);
          }
        }}
      >
        <SelectTrigger
          id={field.name}
          name={field.name}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? errorId : undefined}
          className={cn(
            "h-10 w-full bg-card px-3.5 text-sm data-[size=default]:h-10 dark:bg-card",
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
