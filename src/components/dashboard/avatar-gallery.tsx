"use client";

import { useState } from "react";
import Image from "next/image";

import { Pencil } from "lucide-react";

import { AppDialog } from "@/components/dashboard/app-dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AVATAR_STYLES,
  getAvatarUrl,
  isAvatarStyleName,
} from "@/lib/avatar-options";
import { FieldProperties } from "@/types/types";

type AvatarGalleryProps = Omit<
  FieldProperties,
  "type" | "label" | "placeholder"
> & {
  seed: string;
};

export function AvatarGallery({ seed, field }: AvatarGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = isAvatarStyleName(field.state.value)
    ? field.state.value
    : "lorelei";

  return (
    <Field className="items-center">
      <AppDialog
        title="Choose your avatar"
        open={isOpen}
        onOpenChange={setIsOpen}
        className="sm:max-w-2xl"
        trigger={
          <Button
            variant={"ghost"}
            aria-label="Change avatar"
            className="relative mx-auto size-24! rounded-full p-0"
          >
            <Image
              src={getAvatarUrl(selected, seed)}
              alt=""
              width={96}
              height={96}
              unoptimized
              className="rounded-full"
            />
            <span className="absolute right-0 bottom-0 rounded-full border bg-background p-1.5">
              <Pencil className="size-3.5" aria-hidden="true" />
            </span>
          </Button>
        }
      >
        <ScrollArea className={"max-h-[85dvh]"}>
          <RadioGroup
            aria-label="Avatar style"
            value={selected}
            onValueChange={(value) => {
              if (!isAvatarStyleName(value)) return;

              field.handleChange(value);
            }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
          >
            {AVATAR_STYLES.map((style) => (
              <FieldLabel
                key={style}
                className="flex w-full cursor-pointer flex-col items-center gap-3 rounded-xl border p-4 transition-colors hover:bg-muted has-data-checked:border-primary has-data-checked:bg-primary/5"
              >
                <Image
                  src={getAvatarUrl(style, seed)}
                  alt=""
                  width={96}
                  height={96}
                  unoptimized
                  className="rounded-full max-sm:size-16"
                />
                <span className="flex items-center gap-2 text-xs font-medium capitalize">
                  <RadioGroupItem value={style} />
                  {style.replaceAll("-", " ")}
                </span>
              </FieldLabel>
            ))}
          </RadioGroup>
        </ScrollArea>
        <Button onClick={() => setIsOpen(false)}>Done</Button>
      </AppDialog>
    </Field>
  );
}
