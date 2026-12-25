import type { AnyFieldApi } from "@tanstack/react-form-nextjs";

export type FieldProperties = {
  field: AnyFieldApi;
  label?: string;
  placeholder?: string;
  type?: "text" | "email";
};
