"use client";

import type { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";

import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { FieldProperties } from "@/types/types";

type CheckboxFieldProperties = FieldProperties & CheckboxPrimitive.Root.Props;

export function CheckboxField({
  label,
  className,
  field,
  ...props
}: CheckboxFieldProperties) {
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  const errorId = `${field.name}-error`;

  return (
    <Field
      data-invalid={isInvalid || undefined}
      className={cn("gap-1.5", className)}
    >
      <div className="flex items-center gap-2.5">
        <Checkbox
          id={field.name}
          name={field.name}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? errorId : undefined}
          checked={field.state.value}
          onCheckedChange={(val) => field.handleChange(val)}
          {...props}
        />
        <Label
          htmlFor={field.name}
          className="cursor-pointer text-sm font-normal text-muted-foreground"
        >
          {label}
        </Label>
      </div>

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
